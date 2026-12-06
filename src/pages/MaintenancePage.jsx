import { useState } from 'react';
import { Wrench, Search, Upload, Trash2, Send, CheckCircle2, AlertCircle, Calendar, FileText } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/sections/PageHero.jsx';

const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = (import.meta.env.PROD && (!envUrl || envUrl.includes('localhost'))) ? '/api' : (envUrl || '/api');

const STATUS_LABELS = {
  new: 'جديد — قيد المراجعة',
  scheduled: 'تم تحديد موعد الزيارة',
  inprogress: 'جاري التنفيذ',
  done: 'مكتمل',
  cancelled: 'ملغي',
};

export default function MaintenancePage({ navigationSettings = null }) {
  const [form, setForm] = useState({ unitNumber: '', customerName: '', customerPhone: '', description: '' });
  const [attachments, setAttachments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState(null);

  const [trackQuery, setTrackQuery] = useState({ unitNumber: '', customerPhone: '' });
  const [tracking, setTracking] = useState(false);
  const [trackError, setTrackError] = useState('');
  const [trackResult, setTrackResult] = useState(null);

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length || !cloudName || !uploadPreset) return;
    setUploadError('');
    setUploading(true);
    try {
      const uploaded = [];
      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('upload_preset', uploadPreset);
        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok || !data?.secure_url) throw new Error('upload_failed');
        uploaded.push(data.secure_url);
      }
      setAttachments((prev) => [...prev, ...uploaded]);
    } catch {
      setUploadError('تعذر رفع المرفق عبر خدمة Cloudinary، يرجى المحاولة مرة أخرى.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitResult(null);
    const unitNumber = form.unitNumber.trim();
    const customerName = form.customerName.trim();
    const customerPhone = form.customerPhone.trim();
    const description = form.description.trim();

    if (!unitNumber) return setSubmitError('يرجى إدخال رقم الوحدة.');
    if (!customerName) return setSubmitError('يرجى إدخال الاسم الكامل.');
    if (!customerPhone || customerPhone.replace(/[\s\-()]/g, '').length < 8) {
      return setSubmitError('يرجى إدخال رقم جوال صحيح.');
    }
    if (!description) return setSubmitError('يرجى كتابة وصف طلب الصيانة.');

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/maintenance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unitNumber, customerName, customerPhone, description, attachments }),
      });
      const data = await res.json();
      if (!res.ok) return setSubmitError(data?.message || 'تعذر إرسال طلب الصيانة.');
      setSubmitResult({ id: data.id, status: data.status, message: data.message });
      setForm({ unitNumber: '', customerName: '', customerPhone: '', description: '' });
      setAttachments([]);
    } catch {
      setSubmitError('حدث خطأ أثناء الاتصال بالخادم، يرجى المحاولة لاحقاً.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    setTrackError('');
    setTrackResult(null);
    const unitNumber = trackQuery.unitNumber.trim();
    const customerPhone = trackQuery.customerPhone.trim();
    if (!unitNumber || !customerPhone) {
      return setTrackError('يرجى إدخال رقم الوحدة ورقم الجوال للمتابعة.');
    }

    setTracking(true);
    try {
      const params = new URLSearchParams({ unitNumber, customerPhone });
      const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/maintenance/track?${params.toString()}`);
      const data = await res.json();
      if (res.status === 404 || !res.ok || !data?.data) {
        return setTrackError('لم يتم العثور على طلب صيانة مطابق لرقم الوحدة ورقم الجوال المدخلين.');
      }
      setTrackResult(data.data);
    } catch {
      setTrackError('تعذر الاستعلام عن الطلب حالياً، يرجى المحاولة لاحقاً.');
    } finally {
      setTracking(false);
    }
  };

  const inputClass = 'w-full px-4 py-2.5 rounded-xl bg-white border border-[#c4a46a]/35 focus:border-maysar-green focus:outline-hidden text-maysar-deep';

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* 1. Hero (Centered Dark Green Band matching Home Hero) */}
      <PageHero
        eyebrow="خدمات ما بعد البيع"
        icon={Wrench}
        titleLine1="طلبات الصيانة"
        titleLine2="والمتابعة"
        subtitle="خدمة مخصصة لملاك الوحدات لرفع طلبات الصيانة الدورية أو الطارئة ومتابعة حالة التنفيذ وموعد الزيارة."
      />

      <main className="flex-1 w-full">
        {/* 2. Cream Band: Submit New Maintenance Request */}
        <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Wrench className="w-3.5 h-3.5 text-maysar-gold" />
                <span>خدمات ما بعد البيع</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                رفع <span className="text-maysar-gold">طلب صيانة</span> جديد
              </h2>
              <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                يرجى تعبئة بيانات الوحدة ووصف الملاحظة بدقة لتسهيل خدمة فريق الصيانة.
              </p>
            </Reveal>

            <Reveal delay={100} className="bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs">
              <div className="p-7 sm:p-9 lg:p-10 bg-white/80">
                {submitResult && (
                  <div className="p-4 mb-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      <span>{submitResult.message || 'تم استلام طلب الصيانة بنجاح.'}</span>
                    </div>
                    <p className="pr-7">
                      رقم الطلب: <span className="font-mono font-bold select-all tabular-nums" dir="ltr">{submitResult.id || '—'}</span>
                    </p>
                  </div>
                )}

                {submitError && (
                  <div className="p-4 mb-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-maysar-green font-bold mb-1.5">رقم الوحدة *</label>
                      <input type="text" required placeholder="مثال: A-101" value={form.unitNumber} onChange={(e) => setForm({ ...form, unitNumber: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-maysar-green font-bold mb-1.5">رقم الجوال *</label>
                      <input type="tel" required placeholder="05XXXXXXXX" dir="ltr" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} className={`${inputClass} font-mono text-right tabular-nums`} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">الاسم الكامل *</label>
                    <input type="text" required placeholder="الاسم الثلاثي..." value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className={inputClass} />
                  </div>

                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">وصف طلب الصيانة *</label>
                    <textarea rows={4} required placeholder="اشرح المشكلة أو الملاحظة ومكانها داخل الوحدة..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
                  </div>

                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">مرفقات اختيارية (صور أو ملفات PDF)</label>
                    {cloudName && uploadPreset ? (
                      <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-dashed border-[#c4a46a]/50 text-maysar-green font-bold cursor-pointer hover:bg-maysar-cream transition-colors">
                        <Upload className="w-4 h-4 text-maysar-green" />
                        <span>{uploading ? 'جاري رفع المرفقات...' : 'اختيار صور أو PDF من الجهاز'}</span>
                        <input type="file" accept="image/*,.pdf,application/pdf" multiple onChange={handleFileUpload} disabled={uploading} className="hidden" />
                      </label>
                    ) : (
                      <p className="text-[11px] text-maysar-deep/65">خدمة إرفاق الملفات غير متاحة مؤقتاً، ويمكنك إرسال الصور عبر الواتساب بعد إرسال الطلب.</p>
                    )}
                    {uploadError && <p className="text-rose-700 mt-1.5">{uploadError}</p>}
                    {attachments.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {attachments.map((url, idx) => (
                          <li key={url + idx} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-[#c4a46a]/25">
                            <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-maysar-green hover:underline truncate">
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">مرفق {idx + 1}</span>
                            </a>
                            <button type="button" onClick={() => setAttachments((prev) => prev.filter((_, i) => i !== idx))} className="text-rose-700 hover:text-rose-900 p-1" aria-label="حذف المرفق">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button type="submit" disabled={submitting || uploading} className="w-full py-3.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold transition-all duration-300 motion-reduce:transition-none flex items-center justify-center gap-2 shadow-xs disabled:opacity-60">
                    <Send className="w-4 h-4 text-maysar-gold" />
                    <span>{submitting ? 'جاري الإرسال...' : 'إرسال طلب الصيانة'}</span>
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Sand Band: Track Maintenance Request */}
        <section className="py-20 md:py-28 bg-maysar-sand overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Search className="w-3.5 h-3.5 text-maysar-gold" />
                <span>حالة الطلب</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                متابعة <span className="text-maysar-gold">حالة طلب</span> الصيانة
              </h2>
              <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                أدخل رقم الوحدة ورقم الجوال المسجل في الطلب للاطلاع على آخر التحديثات.
              </p>
            </Reveal>

            <Reveal delay={100} className="bg-maysar-cream p-7 sm:p-9 rounded-3xl border border-[#c4a46a]/30 shadow-xs">
              <form onSubmit={handleTrack} noValidate className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end text-xs">
                <div>
                  <label className="block text-maysar-green font-bold mb-1.5">رقم الوحدة *</label>
                  <input type="text" required placeholder="مثال: A-101" value={trackQuery.unitNumber} onChange={(e) => setTrackQuery({ ...trackQuery, unitNumber: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-maysar-green font-bold mb-1.5">رقم الجوال *</label>
                  <input type="tel" required placeholder="05XXXXXXXX" dir="ltr" value={trackQuery.customerPhone} onChange={(e) => setTrackQuery({ ...trackQuery, customerPhone: e.target.value })} className={`${inputClass} font-mono text-right tabular-nums`} />
                </div>
                <button type="submit" disabled={tracking} className="py-2.5 px-5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-60">
                  <Search className="w-4 h-4 text-maysar-gold" />
                  <span>{tracking ? 'جاري البحث...' : 'استعلام عن الطلب'}</span>
                </button>
              </form>

              {trackError && (
                <div className="mt-4 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                  <span>{trackError}</span>
                </div>
              )}

              {trackResult && (
                <div className="mt-5 p-5 rounded-2xl bg-white/80 border border-[#c4a46a]/30 text-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2 border-b border-[#c4a46a]/25 pb-2">
                    <span className="text-maysar-deep/75 font-bold">حالة الطلب:</span>
                    <span className="px-3 py-1 rounded-full bg-[#243127] text-maysar-gold border border-[#c4a46a]/35 font-bold">
                      {STATUS_LABELS[trackResult.status] || trackResult.status || '—'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-maysar-deep/75 font-bold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-maysar-green" />
                      <span>موعد الزيارة:</span>
                    </span>
                    <span className="font-bold text-maysar-green">
                      {trackResult.appointmentDate
                        ? new Date(trackResult.appointmentDate).toLocaleString('ar-SA', { dateStyle: 'medium', timeStyle: 'short' })
                        : 'لم يحدد بعد'}
                    </span>
                  </div>
                  {trackResult.appointmentNotes && (
                    <div className="pt-1 border-t border-[#c4a46a]/25">
                      <span className="text-maysar-deep/75 font-bold block mb-1">ملاحظات الموعد:</span>
                      <p className="text-maysar-deep leading-relaxed">{trackResult.appointmentNotes}</p>
                    </div>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </section>
      </main>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp />
    </div>
  );
}
