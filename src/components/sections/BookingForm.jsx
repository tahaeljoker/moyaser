import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { createLead } from '../../services/api.js';
import PhoneInputWithCountry from '../ui/PhoneInputWithCountry.jsx';

export default function BookingForm({
  onBookingSuccess,
  onShowToast,
  projectId = null,
  projectName = '',
  selectedUnitCode = '',
  unitOptions = [],
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+966');
  const [selectedOption, setSelectedOption] = useState('');
  const [preferredTime, setPreferredTime] = useState('عصراً');
  const [payment, setPayment] = useState('تمويل بنكي مدعوم');
  const [notes, setNotes] = useState('');
  const [notice, setnotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || name.trim().length < 3) {
      onShowToast('يرجى إدخال الاسم الكريم بشكل صحيح.', 'error');
      return;
    }

    const cleanPhone = String(phone || '').trim().replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?[1-9]\d{7,14}$/.test(cleanPhone)) {
      onShowToast('يرجى إدخال رقم جوال دولي صالح من 8 إلى 15 رقماً.', 'error');
      return;
    }

    const matchedOption = unitOptions.find(([val]) => val === selectedOption);
    const optionLabel = matchedOption ? matchedOption[1] : '';

    setIsSubmitting(true);
    setnotice('');

    let ticket = null;

    try {
      const res = await createLead({
        fullName: name.trim(),
        phone: cleanPhone,
        requestType: 'booking',
        preferredTime,
        paymentMethod: payment,
        projectId: projectId || undefined,
        projectName: projectName || undefined,
        unitCode: selectedUnitCode || selectedOption || undefined,
        notes: `${optionLabel ? `الوحدة: ${optionLabel} | ` : ''}${notes.trim()}`,
      });

      if (res?.data?.ticketNumber) {
        ticket = res.data.ticketNumber;
      }
      if (res?.isDuplicate) {
        onShowToast(res.message, 'info');
      }
      if (ticket == null) return setnotice('\u062a\u0639\u0630\u0631 \u062a\u0623\u0643\u064a\u062f \u062d\u0641\u0638 \u0627\u0644\u0637\u0644\u0628. \u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628 \u0644\u0644\u062a\u0623\u0643\u062f.');
    } catch (err) {
      console.warn('[BookingForm] API sync fallback:', err.message);
      setnotice('\u062a\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649 \u0623\u0648 \u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628.');
      return;
    } finally {
      setIsSubmitting(false);
    }

    const bookingPayload = {
      ticket,
      name: name.trim(),
      phone: cleanPhone,
      property: optionLabel || 'لم يتم تحديد وحدة محددة',
      preferredTime,
      paymentMethod: payment,
      timestamp: new Date().toLocaleDateString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    onBookingSuccess(bookingPayload);
  };

  return (
    <section
      id="booking-section"
      className="py-10 sm:py-14 relative overflow-hidden rounded-3xl bg-maysar-cream border border-[#c4a46a]/30 shadow-xs"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-maysar-green font-bold tracking-wider text-xs bg-maysar-sand px-3.5 py-1.5 rounded-full border border-[#c4a46a]/40 inline-block">
            خطوة نحو الاستقرار
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-maysar-green mt-3 font-display">
            {projectName?.trim()
              ? `احجز استشارتك أو وحدتك في ${projectName.trim()}`
              : 'احجز استشارتك أو وحدتك في تاون هاوس الشامخة'}
          </h2>
          <p className="text-maysar-deep/75 mt-2 text-xs sm:text-sm">
            فريق مُيسّر للتطوير العقاري مستعد لتسهيل إجراءات التملك والتمويل البنكي المتوافق مع الشريعة.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-maysar-sand/60 border border-[#c4a46a]/25 rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-maysar-deep mb-2">الاسم الثلاثي الكريم *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: محمد بن سعد القحطاني"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-maysar-deep/15 text-maysar-deep placeholder-maysar-deep/40 text-xs focus:outline-none focus:border-maysar-green"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-maysar-deep mb-2">رقم الجوال (واتساب) *</label>
              <PhoneInputWithCountry
                value={phone}
                onChange={setPhone}
                required
                className="border-maysar-deep/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-maysar-deep mb-2">الوحدة أو النموذج المرغوب</label>
              <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-maysar-deep/15 text-maysar-deep text-xs focus:outline-none focus:border-maysar-green"
              >
                <option value="">استشارة عامة لكافة النماذج المتاحة</option>
                {unitOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-maysar-deep mb-2">الوقت المفضل للتواصل</label>
              <div className="grid grid-cols-3 gap-2">
                {['صباحاً (9 - 12)', 'ظهراً (1 - 4)', 'عصراً (4 - 9)'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setPreferredTime(time.split(' ')[0])}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-medium border transition ${
                      preferredTime === time.split(' ')[0]
                        ? 'bg-maysar-green text-maysar-cream border-maysar-green font-bold'
                        : 'bg-white text-maysar-deep/80 border-maysar-deep/15 hover:border-maysar-green/40'
                    }`}
                  >
                    {time.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-maysar-deep mb-2">آلية الشراء المفضلة</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'تمويل بنكي مدعوم',
                'دفع نقدي كامل (كاش)',
              ].map((opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-xs transition ${
                    payment === opt
                      ? 'bg-maysar-green text-maysar-cream border-maysar-green font-bold'
                      : 'bg-white border-maysar-deep/15 text-maysar-deep/80 hover:border-maysar-green/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={opt}
                    checked={payment === opt}
                    onChange={(e) => setPayment(e.target.value)}
                    className="accent-[#243126] focus:ring-0"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-maysar-deep mb-2">ملاحظات أو استفسارات إضافية</label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="هل لديك بنك مفضل، أو تفاصيل خاصة بتمويل سكني؟"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-maysar-deep/15 text-maysar-deep placeholder-maysar-deep/40 text-xs focus:outline-none focus:border-maysar-green resize-none"
            />
          </div>

          <p role="alert" className="text-red-700 text-xs font-medium">
            {notice}
          </p>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold text-sm shadow-xs transition disabled:opacity-60"
            >
              {isSubmitting ? 'جاري إرسال الطلب...' : 'تأكيد إرسال الطلب وحجز موعد استشارة'}
            </button>
            <p className="text-center text-[11px] text-maysar-deep/65 mt-3">
              معلوماتك محمية ومشفرة وفق أعلى معايير الخصوصية السعودية.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
