import { Router } from 'express';
import mongoose from 'mongoose';
import { Lead } from '../models/Lead.js';
import { Unit } from '../models/Unit.js';
import { User } from '../models/User.js';
import { Project } from '../models/Project.js';
import { verifyToken, requireRole } from '../middleware/auth.js';
import { leadSubmissionLimiter } from '../middleware/rateLimiter.js';
import { sendLeadNotifications } from '../services/whatsappService.js';
import { syncLeadToGoogleSheet, notifySalesViaWhatsApp } from '../services/leadIntegrations.js';

const router = Router();
const intlPhoneRegex = /^\+?[1-9]\d{7,14}$/;
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const CLOSED_LEAD_STAGES = new Set(['closed', 'cancelled', 'sold']);

function getLeadActivityTimestamp(lead) {
  const activityTimestamp = (lead.activityLog || []).reduce((newest, activity) => {
    const timestamp = new Date(activity.createdAt).getTime();
    return Number.isFinite(timestamp) && (newest === null || timestamp > newest) ? timestamp : newest;
  }, null);
  if (activityTimestamp !== null) return activityTimestamp;

  for (const fallback of [lead.updatedAt, lead.createdAt]) {
    const timestamp = fallback ? new Date(fallback).getTime() : NaN;
    if (Number.isFinite(timestamp)) return timestamp;
  }
  return null;
}

function getLeadActionStatus(lead, now) {
  const lastActivity = getLeadActivityTimestamp(lead);
  const ageInMs = lastActivity === null ? 0 : Math.max(0, now - lastActivity);
  return {
    needsAction: !CLOSED_LEAD_STAGES.has(lead.stage) && lastActivity !== null && ageInMs > 5 * DAY_IN_MS,
    stuckDays: Math.floor(ageInMs / DAY_IN_MS),
    lastActivity,
  };
}

const getNextSalesAgent = async () => {
  try {
    const user = await User.findOne({ role: 'sales', isActive: true }).sort({ lastAssignedAt: 1, createdAt: 1 });
    if (user) { user.lastAssignedAt = new Date(); await user.save(); return user; }
  } catch (err) { console.warn('[Round-Robin Error]', err.message); }
  return null;
};

// POST /api/leads (Public)
router.post('/leads', leadSubmissionLimiter, async (req, res) => {
  try {
    const { fullName, phone, unitCode, requestType, visitDate, visitTime, preferredTime, paymentMethod, notes, source, projectId, projectName } = req.body;
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 3) {
      return res.status(400).json({ success: false, message: 'يرجى إدخال الاسم الثلاثي (3 أحرف على الأقل).' });
    }
    const cleanPhone = String(phone || '').trim().replace(/[\s\-()]/g, '');
    if (!intlPhoneRegex.test(cleanPhone)) {
      return res.status(400).json({ success: false, message: 'رقم الجوال يجب أن يكون رقماً صالحاً.' });
    }

    const cleanUnit = unitCode ? unitCode.toUpperCase().trim() : null;
    let resolvedProjectId = projectId || null;
    let resolvedProjectName = projectName || '';
    let unit = cleanUnit ? await Unit.findOne({ unitCode: cleanUnit }) : null;
    if (unit && !resolvedProjectId && unit.projectId) {
      resolvedProjectId = unit.projectId;
      resolvedProjectName = unit.projectName || '';
    }
    if (resolvedProjectId && !resolvedProjectName) {
      const proj = await Project.findById(resolvedProjectId).select('name');
      if (proj) resolvedProjectName = proj.name;
    }

    const existingLead = await Lead.findOne({ phone: cleanPhone, stage: { $ne: 'cancelled' } }).sort({ createdAt: -1 });
    if (existingLead) {
      existingLead.activityLog.push({
        note: `استفسار إضافي${cleanUnit ? ` للوحدة ${cleanUnit}` : ''}${notes ? `: ${notes}` : ''}`,
        authorName: 'النظام الآلي', authorRole: 'system', createdAt: new Date(),
      });
      await existingLead.save();
      return res.status(200).json({
        success: true, isDuplicate: true,
        message: `طلبك مسجل مسبقاً (${existingLead.ticketNumber}). تم تحديث ملفك وسنتواصل معك قريباً.`,
        data: existingLead,
      });
    }

    const assignedUser = await getNextSalesAgent();
    const lead = new Lead({
      fullName: fullName.trim(), phone: cleanPhone, unitCode: cleanUnit,
      projectId: resolvedProjectId, projectName: resolvedProjectName,
      requestType: ['booking', 'inspection', 'waitlist'].includes(requestType) ? requestType : 'inspection',
      source: ['website', 'walk_in', 'phone', 'whatsapp'].includes(source) ? source : 'website',
      visitDate: visitDate ? String(visitDate).trim() : null,
      visitTime: visitTime ? String(visitTime).trim() : null,
      preferredTime: preferredTime ? String(preferredTime).trim() : null,
      paymentMethod: paymentMethod ? String(paymentMethod).trim() : 'تمويل بنكي مدعوم',
      notes: notes ? String(notes).trim().slice(0, 1000) : '', stage: 'prospective',
      assignedAgent: assignedUser ? assignedUser._id : null, assignedAgentName: assignedUser ? assignedUser.name : null,
    });

    await lead.save();
    const project = resolvedProjectId ? await Project.findById(resolvedProjectId) : null;
    syncLeadToGoogleSheet(lead).catch(() => {});
    notifySalesViaWhatsApp(lead, project).catch(() => {});
    sendLeadNotifications(lead, unit, assignedUser?.phone).catch(() => {});

    res.status(201).json({ success: true, message: 'تم تسجيل طلبك بنجاح.', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل تسجيل الطلب.' });
  }
});

// POST /api/admin/leads (Staff Entry)
router.post('/admin/leads', verifyToken, requireRole(['super_admin', 'admin', 'receptionist', 'sales']), async (req, res) => {
  try {
    const { fullName, phone, unitCode, stage, notes, source, nextFollowUpDate, preferredTime, projectId, projectName } = req.body;
    if (!fullName || !phone) return res.status(400).json({ success: false, message: 'الاسم ورقم الجوال مطلوبان.' });
    const cleanPhone = String(phone).trim().replace(/[\s\-()]/g, '');
    if (!intlPhoneRegex.test(cleanPhone)) return res.status(400).json({ success: false, message: 'رقم الجوال غير صحيح.' });

    const cleanUnit = unitCode ? unitCode.toUpperCase().trim() : null;
    let resolvedProjectId = projectId || null;
    let resolvedProjectName = projectName || '';
    if (resolvedProjectId && !resolvedProjectName) {
      const proj = await Project.findById(resolvedProjectId).select('name');
      if (proj) resolvedProjectName = proj.name;
    }

    const assignedUser = req.user.role === 'sales' ? { _id: req.user.id, name: req.user.name, phone: req.user.phone } : await getNextSalesAgent();
    const leadStage = ['prospective', 'reserved', 'closed', 'cancelled'].includes(stage) ? stage : 'prospective';

    const lead = new Lead({
      fullName: fullName.trim(), phone: cleanPhone, unitCode: cleanUnit, requestType: 'inspection',
      projectId: resolvedProjectId, projectName: resolvedProjectName,
      source: ['website', 'walk_in', 'phone', 'whatsapp'].includes(source) ? source : 'walk_in',
      stage: leadStage, notes: notes ? String(notes).trim().slice(0, 1000) : 'تسجيل زيارة مكتبية / اتصال مباشر',
      preferredTime: preferredTime ? String(preferredTime).trim() : null,
      nextFollowUpDate: nextFollowUpDate ? new Date(nextFollowUpDate) : null,
      reservationExpiresAt: leadStage === 'reserved' ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) : null,
      assignedAgent: assignedUser ? assignedUser._id : null, assignedAgentName: assignedUser ? assignedUser.name : null,
    });

    await lead.save();
    if (cleanUnit) {
      if (leadStage === 'reserved') await Unit.updateOne({ unitCode: cleanUnit }, { $set: { status: 'reserved' } });
      if (leadStage === 'closed') await Unit.updateOne({ unitCode: cleanUnit }, { $set: { status: 'sold' } });
    }
    const project = resolvedProjectId ? await Project.findById(resolvedProjectId) : null;
    syncLeadToGoogleSheet(lead).catch(() => {});
    notifySalesViaWhatsApp(lead, project).catch(() => {});

    res.status(201).json({ success: true, message: 'تم تسجيل العميل بنجاح.', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل تسجيل العميل.' });
  }
});

// GET /api/admin/leads (Protected)
router.get('/admin/leads', verifyToken, requireRole(['super_admin', 'admin', 'receptionist', 'sales']), async (req, res) => {
  try {
    const { stage, unitCode, search, projectId, slug, projectSlug, needsAction, sort } = req.query;
    const filter = {};
    if (req.user.role === 'sales') filter.assignedAgent = req.user.id;
    if (stage && ['prospective', 'reserved', 'closed', 'cancelled'].includes(stage)) filter.stage = stage;
    if (unitCode) filter.unitCode = unitCode.toUpperCase().trim();
    if (projectId) filter.projectId = projectId;
    else if (slug || projectSlug) {
      const proj = await Project.findOne({ slug: slug || projectSlug }).select('_id');
      if (proj) filter.projectId = proj._id;
    }
    if (search) {
      const q = String(search).trim();
      filter.$or = [{ fullName: { $regex: q, $options: 'i' } }, { phone: { $regex: q, $options: 'i' } }, { ticketNumber: { $regex: q, $options: 'i' } }];
    }

    const matchStage = req.user.role === 'sales' ? [{ $match: { assignedAgent: new mongoose.Types.ObjectId(req.user.id) } }] : [];
    const now = Date.now();
    const [leads, counts] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).populate('assignedAgent', 'name email phone'),
      Lead.aggregate([...matchStage, { $group: { _id: '$stage', count: { $sum: 1 } } }]),
    ]);

    const summary = { prospective: 0, reserved: 0, closed: 0, cancelled: 0, total: 0 };
    counts.forEach((c) => { if (summary[c._id] !== undefined) summary[c._id] = c.count; summary.total += c.count; });
    const responseLeads = leads.map((lead) => {
      const data = lead.toObject();
      const actionStatus = getLeadActionStatus(data, now);
      return {
        data: { ...data, needsAction: actionStatus.needsAction, stuckDays: actionStatus.stuckDays },
        lastActivity: actionStatus.lastActivity,
      };
    })
      .filter((lead) => needsAction !== 'true' || lead.data.needsAction);
    if (sort === 'oldest') responseLeads.sort((a, b) => a.lastActivity - b.lastActivity);
    const data = responseLeads.map((lead) => lead.data);
    res.json({ success: true, summary, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل استرجاع سجل الطلبات.' });
  }
});

// PATCH /api/admin/leads/:id (Protected)
router.patch('/admin/leads/:id', verifyToken, requireRole(['super_admin', 'admin', 'receptionist', 'sales']), async (req, res) => {
  try {
    const { stage, cancellationReason, reservationExpiresAt, assignedAgent, notes, source, nextFollowUpDate, preferredTime, financing, handover, projectId, projectName } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'طلب العميل غير موجود.' });
    if (req.user.role === 'sales' && String(lead.assignedAgent) !== req.user.id) {
      return res.status(403).json({ success: false, message: 'غير مصرح بتعديل طلب غير مسند إليك.' });
    }

    if (stage && ['prospective', 'reserved', 'closed', 'cancelled'].includes(stage)) {
      const prevStage = lead.stage;
      lead.stage = stage;
      if (stage === 'reserved' && !lead.reservationExpiresAt) {
        lead.reservationExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      }
      if (lead.unitCode) {
        if (stage === 'reserved') await Unit.updateOne({ unitCode: lead.unitCode }, { $set: { status: 'reserved' } });
        else if (stage === 'closed') await Unit.updateOne({ unitCode: lead.unitCode }, { $set: { status: 'sold' } });
        else if (['prospective', 'cancelled'].includes(stage) && ['reserved', 'closed'].includes(prevStage)) {
          const other = await Lead.findOne({ _id: { $ne: lead._id }, unitCode: lead.unitCode, stage: 'reserved' });
          if (!other) await Unit.updateOne({ unitCode: lead.unitCode }, { $set: { status: 'available' } });
        }
      }
    }

    if (cancellationReason !== undefined) lead.cancellationReason = cancellationReason;
    if (reservationExpiresAt !== undefined) lead.reservationExpiresAt = reservationExpiresAt ? new Date(reservationExpiresAt) : null;
    if (source) lead.source = source;
    if (preferredTime !== undefined) lead.preferredTime = preferredTime;
    if (nextFollowUpDate !== undefined) lead.nextFollowUpDate = nextFollowUpDate ? new Date(nextFollowUpDate) : null;
    if (projectId !== undefined) lead.projectId = projectId || null;
    if (projectName !== undefined) lead.projectName = String(projectName).trim();
    if (financing) lead.financing = { ...lead.financing?.toObject(), ...financing };
    if (handover) lead.handover = { ...lead.handover?.toObject(), ...handover };
    if (assignedAgent !== undefined && ['super_admin', 'admin'].includes(req.user.role)) {
      const agent = assignedAgent ? await User.findById(assignedAgent) : null;
      lead.assignedAgent = agent ? agent._id : null;
      lead.assignedAgentName = agent ? agent.name : null;
    }
    if (typeof notes === 'string') lead.notes = notes.trim().slice(0, 1000);

    await lead.save();
    res.json({ success: true, message: 'تم تحديث بيانات الطلب بنجاح.', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل تحديث بيانات الطلب.' });
  }
});

// POST /api/admin/leads/:id/activities (Protected)
router.post('/admin/leads/:id/activities', verifyToken, requireRole(['super_admin', 'admin', 'receptionist', 'sales']), async (req, res) => {
  try {
    const { note, nextFollowUpDate } = req.body;
    if (!note || typeof note !== 'string' || note.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'يرجى كتابة نص الملاحظة.' });
    }
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'طلب العميل غير موجود.' });
    if (req.user.role === 'sales' && String(lead.assignedAgent) !== req.user.id) {
      return res.status(403).json({ success: false, message: 'غير مصرح بإضافة متابعة لطلب غير مسند إليك.' });
    }

    lead.activityLog.push({ note: note.trim(), authorName: req.user.name || 'موظف ميسر', authorRole: req.user.role || 'staff', createdAt: new Date() });
    if (nextFollowUpDate !== undefined) lead.nextFollowUpDate = nextFollowUpDate ? new Date(nextFollowUpDate) : null;
    await lead.save();
    res.status(201).json({ success: true, message: 'تمت إضافة سجل المتابعة بنجاح.', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل إضافة سجل المتابعة.' });
  }
});

export const PAYMENT_PLANS = ['full', 'depositbank', 'depositclient', 'bankonly'];
export const FINANCING_STATUSES = ['not_started', 'pending', 'approved', 'rejected'];
export const DOCUMENT_KEYS = ['nationalId', 'depositReceipt', 'financingProof', 'allocationForm'];

export function computeLeadStageFromLifecycle(lead) {
  const docs = lead?.documents || {};
  const allDocs = DOCUMENT_KEYS.every((k) => Boolean(docs[k]));
  const plan = lead?.paymentPlan || null;
  const paid = Number(lead?.amountPaid) || 0;
  const fin = lead?.financingStatus || 'not_started';

  const paymentReady =
    (plan === 'full' && paid > 0) ||
    (['depositbank', 'depositclient', 'bankonly'].includes(plan) && fin === 'approved');

  if (allDocs && paymentReady) return 'closed';
  if (PAYMENT_PLANS.includes(plan) || paid > 0 || ['pending', 'approved'].includes(fin)) {
    return 'reserved';
  }
  return 'prospective';
}

export function isLeadUnitSoldDisplay(lead) {
  if (lead?.stage !== 'closed') return false;
  const docs = lead?.documents || {};
  if (!DOCUMENT_KEYS.every((k) => Boolean(docs[k]))) return false;
  return ['preparing_unit', 'delivered'].includes(lead?.handover?.status);
}

// PATCH /api/admin/leads/:id/lifecycle (Protected: server-computed stage, no client stage accepted)
router.patch('/admin/leads/:id/lifecycle', verifyToken, requireRole(['super_admin', 'admin', 'receptionist', 'sales']), async (req, res) => {
  try {
    const { paymentPlan, amountPaid, financingStatus, documents, handoverStatus } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'طلب العميل غير موجود.' });
    if (req.user.role === 'sales' && String(lead.assignedAgent) !== req.user.id) {
      return res.status(403).json({ success: false, message: 'غير مصرح بتعديل طلب غير مسند إليك.' });
    }

    if (paymentPlan !== undefined) {
      if (paymentPlan !== null && !PAYMENT_PLANS.includes(paymentPlan)) {
        return res.status(400).json({ success: false, message: 'خطة الدفع غير صالحة.' });
      }
      lead.paymentPlan = paymentPlan;
    }
    if (amountPaid !== undefined) {
      const n = Number(amountPaid);
      if (Number.isNaN(n) || n < 0) {
        return res.status(400).json({ success: false, message: 'المبلغ المدفوع غير صالح.' });
      }
      lead.amountPaid = n;
    }
    if (financingStatus !== undefined) {
      if (!FINANCING_STATUSES.includes(financingStatus)) {
        return res.status(400).json({ success: false, message: 'حالة التمويل غير صالحة.' });
      }
      lead.financingStatus = financingStatus;
    }
    if (documents && typeof documents === 'object') {
      const currentDocs = lead.documents?.toObject ? lead.documents.toObject() : (lead.documents || {});
      for (const key of DOCUMENT_KEYS) {
        if (documents[key] !== undefined) currentDocs[key] = Boolean(documents[key]);
      }
      lead.documents = currentDocs;
    }
    if (handoverStatus && ['pending_deed', 'preparing_unit', 'delivered'].includes(handoverStatus)) {
      lead.handover = { ...(lead.handover?.toObject ? lead.handover.toObject() : (lead.handover || {})), status: handoverStatus };
    }

    lead.stage = computeLeadStageFromLifecycle(lead);
    await lead.save();

    res.json({
      success: true,
      message: 'تم تحديث بيانات دورة الطلب وحساب المرحلة تلقائياً.',
      data: lead,
      soldDisplay: isLeadUnitSoldDisplay(lead),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'فشل تحديث دورة الطلب.' });
  }
});

export default router;
