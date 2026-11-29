import { Plus, Trash2, FileText } from 'lucide-react';

export const DEFAULT_SITE_CONTENT = {
  navbarLinks: [
    { label: 'الرئيسية', to: '/' },
    { label: 'مشاريعنا', to: '/projects' },
    { label: 'من نحن', to: '/about' },
    { label: 'خدماتنا', to: '/services' },
    { label: 'تواصل معنا', to: '/contact' },
  ],
  logoPath: '/brand/brand-logo.png',
  heroEyebrow: 'ميسر للتطوير العقاري',
  heroTitleLine1: 'مجتمعات سكنية مستقلة',
  heroTitleLine2: 'بالمنطقة الشرقية',
  heroCtaPrimary: 'استكشف مشاريعنا ←',
  heroCtaSecondary: 'احجز معاينة',
  featuredProject: {
    badge: 'المشروع الأيقوني الرائد',
    title: 'تاون هاوس الشامخة — الدمام',
    description: 'مجتمع سكني متكامل يجمع بين الاستقلالية الإنشائية التامة وجودة البناء المستدامة في موقع استراتيجي مطل مباشرة على حديقة الأثير العامة.',
    ctaLabel: 'استعرض تفاصيل المشروع',
    specs: [
      { label: 'الوحدات', value: '15 تاون هاوس' },
      { label: 'النماذج', value: '6 نماذج (A–F)' },
      { label: 'المسطحات', value: '302 – 428 م²' },
      { label: 'الاستقلالية', value: 'وحدات مستقلة بالكامل' },
    ],
    media: [
      { label: 'الواجهة الخارجية', url: '/images/shamkha/hero-exterior.webp' },
      { label: 'التشطيبات الداخلية', url: '/images/shamkha/interior-1.webp' },
      { label: 'المخطط العام', url: '/images/shamkha/masterplan.webp' },
    ],
  },
  whyUsPillars: [
    { title: 'استقلالية إنشائية تامة', desc: 'نضمن الخصوصية العائلية المطلقة عبر مداخل وكراجات سيارات مستقلة، وجدران إنشائية منفصلة بدون أي فواصل مشتركة.' },
    { title: 'استقلالية كاملة للوحدات', desc: 'كافة وحداتنا متوافقة مع حلول كافة البنوك والجهات التمويلية.' },
    { title: 'كود البناء السعودي وتأمين العيوب', desc: 'تطبيق دقيق لكافة اشتراطات كود البناء السعودي تحت إشراف هندسي معتمد، مع وثيقة تأمين شاملة لمدة 10 سنوات ضد العيوب الخفية.' },
    { title: 'ضمانات ممتدة من الشركات المصنعة', desc: 'توريدات معتمدة من كبرى المصانع الوطنية مباشرة، تشمل ضمان 25 سنة على القواطع الكهربائية وضمان 10 سنوات على العزل.' },
  ],
  homeServicesItems: [
    { title: 'تطوير المجتمعات السكنية', desc: 'انتقاء المواقع الحيوية في المنطقة الشرقية وتطوير مشاريع تاون هاوس متكاملة تجمع جمالية الواجهات وتكامل الخدمات الحضرية.' },
    { title: 'الإشراف الهندسي وضبط الجودة', desc: 'مراقبة فنية صارمة لمراحل التنفيذ من الأساسات وحتى التشطيب النهائي بما يطابق كود البناء السعودي ويوفر ضمانات ممتدة.' },
    { title: 'تسهيل التملك والاستشارات العقارية', desc: 'تقديم الاستشارات التخصصية لمساعدة الأسر في اختيار النموذج الأنسب، ومتابعة إجراءات التمويل البنكي.' },
  ],
  homeContactCta: {
    title: 'هل تبحث عن مستشارك العقاري الموثوق بالمنطقة الشرقية؟',
    desc: 'فريقنا الهندسي والتسويقي على أتم الاستعداد لمناقشة تطلعاتكم السكنية والإجابة على كافة الاستفسارات المتعلقة بالمشاريع والوحدات وتسهيلات التمويل البنكي.',
    buttonLabel: 'احجز جلسة استشارية',
  },
  aboutValues: [
    { title: 'الاستقلالية المعمارية', desc: 'كل وحدة سكنية مصممة بعدادات منفصلة ومداخل وكراجات خاصة تضمن الخصوصية الكاملة.' },
    { title: 'الجودة الإنشائية المستدامة', desc: 'التزام صارم باشتراطات كود البناء السعودي وتأمين شامل ضد العيوب الخفية يمتد إلى 10 سنوات.' },
    { title: 'الشفافية والموثوقية', desc: 'توثيق لكافة مراحل التنفيذ وضمانات المواد.' },
    { title: 'خدمات ما بعد البيع', desc: 'مرافقة مستمرة للعميل تشمل الصيانة المجانية في السنة الأولى وتأسيس وإدارة اتحاد الملاك لتيسير السكن.' },
  ],
  servicesPageItems: [
    { title: 'التطوير العقاري السكني الشامل', desc: 'تخطيط وتنفيذ مجتمعات تاون هاوس حديثة بمعايير هندسية متقدمة تضمن الاستقلالية التامة للوحدة والمدخل والكراج.' },
    { title: 'التصميم المعماري الداخلي واستغلال الفراغات', desc: 'دراسات هندسية دقيقة لتوزيع المساحات تحقق أقصى درجات الراحة والخصوصية للعائلة، مع توظيف الأفنية السماوية (Sky Light) لتحقيق وفرة في الإنارة الطبيعية وتقليل استهلاك الطاقة.' },
    { title: 'المطابخ والتشطيبات الفاخرة المعتمدة', desc: 'توريد وتركيب مواد تشطيب عالية الجودة بشراكة مع كبرى العلامات المعتمدة، لضمان استدامة التمديدات والدهانات والعوازل مع شهادات ضمان موثقة وممتدة.' },
    { title: 'تأسيس البنية الذكية وحلول الأتمتة', desc: 'تجهيز الوحدات بالبنية التحتية اللازمة لدعم حلول المنازل الذكية، بما في ذلك أقفال الأبواب الإلكترونية، وأجهزة التحكم بالإضاءة والتكييف، وتأسيس شبكات الألياف البصرية.' },
  ],
  contactPage: {
    title: 'تواصل مع مُيسر',
    desc: 'نسعد بالإجابة على استفساراتكم وحجز مواعيد المعاينة الميدانية لمشاريعنا بالدمام والمنطقة الشرقية.',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    desc: 'عذراً، الرابط الذي تحاول الوصول إليه غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح مشاريعنا.',
  },
};

export function mergeSiteContent(incoming) {
  const src = incoming || {};
  return {
    ...DEFAULT_SITE_CONTENT,
    ...src,
    navbarLinks: Array.isArray(src.navbarLinks) ? src.navbarLinks : DEFAULT_SITE_CONTENT.navbarLinks,
    featuredProject: {
      ...DEFAULT_SITE_CONTENT.featuredProject,
      ...(src.featuredProject || {}),
      specs: Array.isArray(src.featuredProject?.specs) ? src.featuredProject.specs : DEFAULT_SITE_CONTENT.featuredProject.specs,
      media: Array.isArray(src.featuredProject?.media) ? src.featuredProject.media : DEFAULT_SITE_CONTENT.featuredProject.media,
    },
    whyUsPillars: Array.isArray(src.whyUsPillars) ? src.whyUsPillars : DEFAULT_SITE_CONTENT.whyUsPillars,
    homeServicesItems: Array.isArray(src.homeServicesItems) ? src.homeServicesItems : DEFAULT_SITE_CONTENT.homeServicesItems,
    homeContactCta: { ...DEFAULT_SITE_CONTENT.homeContactCta, ...(src.homeContactCta || {}) },
    aboutValues: Array.isArray(src.aboutValues) ? src.aboutValues : DEFAULT_SITE_CONTENT.aboutValues,
    servicesPageItems: Array.isArray(src.servicesPageItems) ? src.servicesPageItems : DEFAULT_SITE_CONTENT.servicesPageItems,
    contactPage: { ...DEFAULT_SITE_CONTENT.contactPage, ...(src.contactPage || {}) },
    notFound: { ...DEFAULT_SITE_CONTENT.notFound, ...(src.notFound || {}) },
  };
}

function PairListEditor({ title, items = [], fields, emptyItem, onChange }) {
  const [f1, f2] = fields;
  const updateItem = (idx, key, val) => onChange(items.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
  return (
    <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-bold text-slate-800">{title}</span>
        <button type="button" onClick={() => onChange([...items, { ...emptyItem }])} className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold inline-flex items-center gap-1">
          <Plus className="w-3 h-3" /><span>إضافة</span>
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start p-2 rounded-lg bg-slate-50 border border-slate-100">
          <input type="text" placeholder={f1.label} value={item[f1.key] || ''} onChange={(e) => updateItem(idx, f1.key, e.target.value)} className="sm:col-span-4 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200" />
          {f2.long ? (
            <textarea rows={2} placeholder={f2.label} value={item[f2.key] || ''} onChange={(e) => updateItem(idx, f2.key, e.target.value)} className="sm:col-span-7 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 resize-y" />
          ) : (
            <input type="text" dir={f2.ltr ? 'ltr' : 'rtl'} placeholder={f2.label} value={item[f2.key] || ''} onChange={(e) => updateItem(idx, f2.key, e.target.value)} className="sm:col-span-7 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200" />
          )}
          <button type="button" onClick={() => onChange(items.filter((_, i) => i !== idx))} className="sm:col-span-1 p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg justify-self-center" title="حذف">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default function SiteContentEditor({ value, onChange }) {
  const c = mergeSiteContent(value);
  const setField = (key, val) => onChange({ ...c, [key]: val });
  const setNested = (group, key, val) => onChange({ ...c, [group]: { ...c[group], [key]: val } });

  return (
    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
      <h3 className="font-bold text-slate-800 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-emerald-800" /><span>محتوى الموقع العام (Site Content)</span></h3>

      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="font-bold text-slate-800 block">الشعار والروابط (Navbar)</span>
        <input type="text" dir="ltr" placeholder="مسار الشعار" value={c.logoPath || ''} onChange={(e) => setField('logoPath', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-mono" />
      </div>
      <PairListEditor title="روابط القائمة العلوية" items={c.navbarLinks} fields={[{ key: 'label', label: 'النص' }, { key: 'to', label: 'المسار', ltr: true }]} emptyItem={{ label: '', to: '/' }} onChange={(v) => setField('navbarLinks', v)} />

      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="font-bold text-slate-800 block">قسم البداية (Hero)</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" placeholder="الشريط العلوي" value={c.heroEyebrow || ''} onChange={(e) => setField('heroEyebrow', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="العنوان السطر 1" value={c.heroTitleLine1 || ''} onChange={(e) => setField('heroTitleLine1', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="العنوان السطر 2" value={c.heroTitleLine2 || ''} onChange={(e) => setField('heroTitleLine2', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="زر رئيسي" value={c.heroCtaPrimary || ''} onChange={(e) => setField('heroCtaPrimary', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="زر ثانوي" value={c.heroCtaSecondary || ''} onChange={(e) => setField('heroCtaSecondary', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
        </div>
      </div>

      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="font-bold text-slate-800 block">المشروع المميز (Featured Project)</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" placeholder="الشارة" value={c.featuredProject.badge || ''} onChange={(e) => setNested('featuredProject', 'badge', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="العنوان" value={c.featuredProject.title || ''} onChange={(e) => setNested('featuredProject', 'title', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <input type="text" placeholder="نص الزر" value={c.featuredProject.ctaLabel || ''} onChange={(e) => setNested('featuredProject', 'ctaLabel', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2" />
          <textarea rows={2} placeholder="الوصف" value={c.featuredProject.description || ''} onChange={(e) => setNested('featuredProject', 'description', e.target.value)} className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2 resize-y" />
        </div>
        <PairListEditor title="مواصفات المشروع المميز" items={c.featuredProject.specs} fields={[{ key: 'label', label: 'العنوان' }, { key: 'value', label: 'القيمة' }]} emptyItem={{ label: '', value: '' }} onChange={(v) => setNested('featuredProject', 'specs', v)} />
        <PairListEditor title="وسائط المشروع المميز" items={c.featuredProject.media} fields={[{ key: 'label', label: 'التسمية' }, { key: 'url', label: 'الرابط', ltr: true }]} emptyItem={{ label: '', url: '' }} onChange={(v) => setNested('featuredProject', 'media', v)} />
      </div>

      <PairListEditor title="ركائز لماذا نحن (Why Us)" items={c.whyUsPillars} fields={[{ key: 'title', label: 'العنوان' }, { key: 'desc', label: 'الوصف', long: true }]} emptyItem={{ title: '', desc: '' }} onChange={(v) => setField('whyUsPillars', v)} />
      <PairListEditor title="خدمات الرئيسية (Home Services)" items={c.homeServicesItems} fields={[{ key: 'title', label: 'العنوان' }, { key: 'desc', label: 'الوصف', long: true }]} emptyItem={{ title: '', desc: '' }} onChange={(v) => setField('homeServicesItems', v)} />

      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="font-bold text-slate-800 block">دعوة التواصل الرئيسية (Home Contact CTA)</span>
        <input type="text" placeholder="العنوان" value={c.homeContactCta.title || ''} onChange={(e) => setNested('homeContactCta', 'title', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
        <textarea rows={2} placeholder="الوصف" value={c.homeContactCta.desc || ''} onChange={(e) => setNested('homeContactCta', 'desc', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 resize-y" />
        <input type="text" placeholder="نص الزر" value={c.homeContactCta.buttonLabel || ''} onChange={(e) => setNested('homeContactCta', 'buttonLabel', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
      </div>

      <PairListEditor title="قيم صفحة من نحن (About Values)" items={c.aboutValues} fields={[{ key: 'title', label: 'العنوان' }, { key: 'desc', label: 'الوصف', long: true }]} emptyItem={{ title: '', desc: '' }} onChange={(v) => setField('aboutValues', v)} />
      <PairListEditor title="عناصر صفحة الخدمات (Services Page)" items={c.servicesPageItems} fields={[{ key: 'title', label: 'العنوان' }, { key: 'desc', label: 'الوصف', long: true }]} emptyItem={{ title: '', desc: '' }} onChange={(v) => setField('servicesPageItems', v)} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
          <span className="font-bold text-slate-800 block">صفحة تواصل معنا (Contact Page)</span>
          <input type="text" placeholder="العنوان" value={c.contactPage.title || ''} onChange={(e) => setNested('contactPage', 'title', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <textarea rows={2} placeholder="الوصف" value={c.contactPage.desc || ''} onChange={(e) => setNested('contactPage', 'desc', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 resize-y" />
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
          <span className="font-bold text-slate-800 block">صفحة 404 (Not Found)</span>
          <input type="text" placeholder="العنوان" value={c.notFound.title || ''} onChange={(e) => setNested('notFound', 'title', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200" />
          <textarea rows={2} placeholder="الوصف" value={c.notFound.desc || ''} onChange={(e) => setNested('notFound', 'desc', e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 resize-y" />
        </div>
      </div>
    </div>
  );
}
