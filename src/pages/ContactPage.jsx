import { useEffect, useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { createLead, fetchSiteSettings } from '../services/api.js';
import { brand } from '../data/projectData.js';

export default function ContactPage({ navigationSettings = null }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    requestType: 'inspection',
    preferredTime: 'عصراً',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSiteSettings().then((r) => r?.data && setSettings(r.data)).catch(() => { });
  }, []);

  const cp = settings?.siteContent?.contactPage;
  const pageTitle = typeof cp?.title === 'string' && cp.title.trim() ? cp.title.trim() : 'تواصل مع مُيسر';
  const pageDesc =
    typeof cp?.desc === 'string' && cp.desc.trim()
      ? cp.desc.trim()
      : 'نسعد بالإجابة على استفساراتكم وحجز مواعيد المعاينة الميدانية لمشاريعنا بالدمام والمنطقة الشرقية.';

  const firstSpaceIdx = pageTitle.indexOf(' ');
  const titleLine1 = firstSpaceIdx > 0 ? pageTitle.slice(0, firstSpaceIdx) : '';
  const titleLine2 = firstSpaceIdx > 0 ? pageTitle.slice(firstSpaceIdx + 1) : pageTitle;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!form.fullName.trim() || !form.phone.trim()) {
      return setErrorMsg('يرجى إدخال الاسم ورقم الجوال.');
    }

    setLoading(true);
    try {
      const res = await createLead({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        requestType: form.requestType,
        preferredTime: form.preferredTime,
        paymentMethod: 'تمويل بنكي مدعوم',
        notes: form.notes.trim() || 'استفسار عبر صفحة التواصل',
        source: 'website',
      });
      if (res?.success) {
        setSuccessMsg(res.message || 'تم تسجيل طلبك وتوليد تذكرة متابعة بنجاح.');
        setForm({ fullName: '', phone: '', requestType: 'inspection', preferredTime: 'عصراً', notes: '' });
      } else {
        setErrorMsg(res?.message || 'تعذر إرسال الطلب.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'حدث خطأ أثناء الإرسال.');
    } finally {
      setLoading(false);
    }
  };

  const waUrl = `https://api.whatsapp.com/send?phone=${brand.whatsapp}&text=${encodeURIComponent(
    'السلام عليكم، أود التواصل مع فريق مبيعات شركة مُيسر للتطوير العقاري.'
  )}`;

  const contactCards = [
    { icon: Phone, label: 'الهاتف المباشر', content: <a href={`tel:${brand.phone}`} className="font-bold text-maysar-green font-mono tabular-nums text-sm hover:text-maysar-deep transition-colors" dir="ltr">{brand.phoneDisplay || '—'}</a> },
    { icon: MessageCircle, label: 'الواتساب', content: <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-maysar-green text-sm hover:underline">محادثة واتساب مبيعات</a> },
    { icon: MapPin, label: 'المقر', content: <span className="font-bold text-maysar-green block">{brand.city && brand.district ? `${brand.city} - ${brand.district}` : (brand.city || '—')}</span> },
    { icon: Clock, label: 'أوقات العمل', content: <span className="font-bold text-maysar-green block">{brand.workingHours || '—'}</span> },
  ];

  const inputClass = 'w-full px-4 py-2.5 rounded-xl bg-white border border-[#c4a46a]/35 focus:border-maysar-green focus:outline-hidden text-maysar-deep';

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* 1. Hero (Centered Dark Green Band matching Home Hero) */}
      <PageHero
        eyebrow="قنوات الاتصال المباشرة"
        icon={Phone}
        titleLine1={titleLine1}
        titleLine2={titleLine2}
        subtitle={pageDesc}
      />

      {/* 2. Cream Band: Contact Info & Form */}
      <main className="flex-1 w-full">
        <section className="py-20 md:py-28 bg-maysar-cream overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-5 space-y-5 text-xs text-maysar-deep/80">
              <div className="space-y-3 mb-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                  <Phone className="w-3.5 h-3.5 text-maysar-gold" />
                  <span>قنوات الاتصال المباشرة</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold font-display text-maysar-green leading-tight">
                  معلومات <span className="text-maysar-gold">الاتصال</span>
                </h2>
              </div>

              {contactCards.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-3xl bg-maysar-sand border border-[#c4a46a]/30 hover:border-maysar-green/40 transition-colors shadow-xs flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 text-maysar-green flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-maysar-deep/65 block text-[11px] font-medium">{item.label}</span>
                      {item.content}
                    </div>
                  </div>
                );
              })}
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7 bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs">
              <div className="p-7 sm:p-9 lg:p-10 bg-white/80">
                <div className="space-y-3 mb-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                    <Send className="w-3.5 h-3.5 text-maysar-gold" />
                    <span>معاينة ميدانية</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold font-display text-maysar-green leading-tight">
                    تسجيل طلب <span className="text-maysar-gold">استفسار</span> أو معاينة
                  </h2>
                  <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                    يرجى ملء البيانات وسيتم الرد عليك في أقرب وقت.
                  </p>
                </div>

                {successMsg && (
                  <div className="p-4 mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}
                {errorMsg && (
                  <div className="p-4 mb-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">الاسم الكريم *</label>
                    <input
                      type="text"
                      required
                      placeholder="محمد أحمد..."
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">رقم الجوال *</label>
                    <input
                      type="tel"
                      required
                      placeholder="05XXXXXXXX"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`${inputClass} font-mono text-right tabular-nums`}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-maysar-green font-bold mb-1.5">نوع الطلب</label>
                      <select
                        value={form.requestType}
                        onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#c4a46a]/35 focus:border-maysar-green focus:outline-hidden text-maysar-deep"
                      >
                        <option value="inspection">معاينة ميدانية</option>
                        <option value="booking">حجز وحدة</option>
                        <option value="waitlist">استفسار عام</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-maysar-green font-bold mb-1.5">الوقت المفضل</label>
                      <select
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#c4a46a]/35 focus:border-maysar-green focus:outline-hidden text-maysar-deep"
                      >
                        <option value="صباحاً">صباحاً (9 - 12)</option>
                        <option value="ظهراً">ظهراً (1 - 4)</option>
                        <option value="عصراً">عصراً (4 - 9)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-maysar-green font-bold mb-1.5">ملاحظات أو استفسار محدد</label>
                    <textarea
                      rows={3}
                      placeholder="أي تفاصيل تود الاستفسار عنها..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none flex items-center justify-center gap-2 shadow-xs disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 text-maysar-gold" />
                    <span>{loading ? 'جاري الإرسال...' : 'إرسال طلب الاستفسار'}</span>
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp />
    </div>
  );
}
