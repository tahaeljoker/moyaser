import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    projectName: { type: String, default: 'تاون هاوس الشامخة', trim: true },
    city: { type: String, default: 'الدمام — حي حديقة الأثير', trim: true },
    heroTitle: { type: String, default: 'تاون هاوس الشامخة', trim: true },
    heroSubtitle: { type: String, default: 'عنوان الاستقرار والرفاهية العائلية بالدمام', trim: true },
    regaLicense: { type: String, default: '', trim: true },
    falLicense: { type: String, default: '', trim: true },
    whatsappNumber: { type: String, default: '966500550223', trim: true },
    phoneNumber: { type: String, default: '+966 50 055 0223', trim: true },
    mapUrl: { type: String, default: 'https://maps.google.com/?q=Dammam+Al+Atheer+Park', trim: true },
    aboutText: {
      type: String,
      default: 'وحدات دوبلكس سكنية مستقلة بتصاميم عصرية ومسطحات بناء واسعة تلبي تطلعات الأسرة السعودية.',
      trim: true,
    },
    heroImageUrl: { type: String, default: '', trim: true },
    heroVideoUrl: { type: String, default: '', trim: true },
    projectTour3dUrl: { type: String, default: '', trim: true },
    galleryImages: [
      {
        url: { type: String, required: true },
        title: { type: String, default: '' },
        category: { type: String, default: 'exterior' },
      },
    ],
    announcementBar: {
      enabled: { type: Boolean, default: false },
      text: { type: String, default: '' },
    },
    socialLinks: {
      snapchat: { type: String, default: '' },
      instagram: { type: String, default: '' },
      x: { type: String, default: '' },
      tiktok: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    officeInfo: {
      address: { type: String, default: 'الدمام — حي حديقة الأثير' },
      workingHours: { type: String, default: 'السبت - الخميس: 9:00 ص - 9:00 م' },
    },
    visibleSections: {
      gallery: { type: Boolean, default: true },
      models: { type: Boolean, default: true },
      unitMatrix: { type: Boolean, default: true },
      location: { type: Boolean, default: true },
      specs: { type: Boolean, default: true },
      guarantees: { type: Boolean, default: true },
      afterSales: { type: Boolean, default: true },
      partners: { type: Boolean, default: true },
    },
    siteCopy: {
      footerBadge1: { type: String, default: '', trim: true, maxlength: 40 },
      footerBadge2: { type: String, default: '', trim: true, maxlength: 40 },
      footerBadge3: { type: String, default: '', trim: true, maxlength: 40 },
      homeServicesConsultationDesc: { type: String, default: '', trim: true, maxlength: 150 },
      partnersMarketingSpec: { type: String, default: '', trim: true, maxlength: 40 },
      partnersWarrantyDesc: { type: String, default: '', trim: true, maxlength: 100 },
      whyUsIndependenceTitle: { type: String, default: '', trim: true, maxlength: 40 },
      whyUsIndependenceDesc: { type: String, default: '', trim: true, maxlength: 90 },
      servicesPageDevDesc: { type: String, default: '', trim: true, maxlength: 160 },
      projectsHeaderDesc: { type: String, default: '', trim: true, maxlength: 210 },
      projectsHeaderStat: { type: String, default: '', trim: true, maxlength: 40 },
      archVisionDesc: { type: String, default: '', trim: true, maxlength: 180 },
      archVisionSpec: { type: String, default: '', trim: true, maxlength: 40 },
      masterplanBadge: { type: String, default: '', trim: true, maxlength: 40 },
      showcaseIndependenceLabel: { type: String, default: '', trim: true, maxlength: 40 },
      showcaseIndependenceVal: { type: String, default: '', trim: true, maxlength: 40 },
      showcaseDesc: { type: String, default: '', trim: true, maxlength: 170 },
      showcaseStatusBadge: { type: String, default: '', trim: true, maxlength: 40 },
      showcaseFooterTag: { type: String, default: '', trim: true, maxlength: 40 },
    },
    siteContent: {
      navbarLinks: {
        type: [{ label: { type: String, default: '' }, to: { type: String, default: '' } }],
        default: () => [
          { label: 'الرئيسية', to: '/' },
          { label: 'مشاريعنا', to: '/projects' },
          { label: 'من نحن', to: '/about' },
          { label: 'خدماتنا', to: '/services' },
          { label: 'تواصل معنا', to: '/contact' },
        ],
      },
      logoPath: { type: String, default: '/brand/brand-logo.png', trim: true },
      heroEyebrow: { type: String, default: 'ميسر للتطوير العقاري', trim: true },
      heroTitleLine1: { type: String, default: 'مجتمعات سكنية مستقلة', trim: true },
      heroTitleLine2: { type: String, default: 'بالمنطقة الشرقية', trim: true },
      heroCtaPrimary: { type: String, default: 'استكشف مشاريعنا ←', trim: true },
      heroCtaSecondary: { type: String, default: 'احجز معاينة', trim: true },
      featuredProject: {
        badge: { type: String, default: 'المشروع الأيقوني الرائد', trim: true },
        title: { type: String, default: 'تاون هاوس الشامخة — الدمام', trim: true },
        description: {
          type: String,
          default: 'مجتمع سكني متكامل يجمع بين الاستقلالية الإنشائية التامة وجودة البناء المستدامة في موقع استراتيجي مطل مباشرة على حديقة الأثير العامة.',
          trim: true,
        },
        ctaLabel: { type: String, default: 'استعرض تفاصيل المشروع', trim: true },
        specs: {
          type: [{ label: { type: String, default: '' }, value: { type: String, default: '' } }],
          default: () => [
            { label: 'الوحدات', value: '15 تاون هاوس' },
            { label: 'النماذج', value: '6 نماذج (A–F)' },
            { label: 'المسطحات', value: '302 – 428 م²' },
            { label: 'الاستقلالية', value: 'وحدات مستقلة بالكامل' },
          ],
        },
        media: {
          type: [{ label: { type: String, default: '' }, url: { type: String, default: '' } }],
          default: () => [
            { label: 'الواجهة الخارجية', url: '/images/shamkha/hero-exterior.webp' },
            { label: 'التشطيبات الداخلية', url: '/images/shamkha/interior-1.webp' },
            { label: 'المخطط العام', url: '/images/shamkha/masterplan.webp' },
          ],
        },
      },
      whyUsPillars: {
        type: [{ title: { type: String, default: '' }, desc: { type: String, default: '' } }],
        default: () => [
          {
            title: 'استقلالية إنشائية تامة',
            desc: 'نضمن الخصوصية العائلية المطلقة عبر مداخل وكراجات سيارات مستقلة، وجدران إنشائية منفصلة بدون أي فواصل مشتركة.',
          },
          {
            title: 'استقلالية كاملة للوحدات',
            desc: 'كافة وحداتنا متوافقة مع حلول كافة البنوك والجهات التمويلية.',
          },
          {
            title: 'كود البناء السعودي وتأمين العيوب',
            desc: 'تطبيق دقيق لكافة اشتراطات كود البناء السعودي تحت إشراف هندسي معتمد، مع وثيقة تأمين شاملة لمدة 10 سنوات ضد العيوب الخفية.',
          },
          {
            title: 'ضمانات ممتدة من الشركات المصنعة',
            desc: 'توريدات معتمدة من كبرى المصانع الوطنية مباشرة، تشمل ضمان 25 سنة على القواطع الكهربائية وضمان 10 سنوات على العزل.',
          },
        ],
      },
      homeServicesItems: {
        type: [{ title: { type: String, default: '' }, desc: { type: String, default: '' } }],
        default: () => [
          {
            title: 'تطوير المجتمعات السكنية',
            desc: 'انتقاء المواقع الحيوية في المنطقة الشرقية وتطوير مشاريع تاون هاوس متكاملة تجمع جمالية الواجهات وتكامل الخدمات الحضرية.',
          },
          {
            title: 'الإشراف الهندسي وضبط الجودة',
            desc: 'مراقبة فنية صارمة لمراحل التنفيذ من الأساسات وحتى التشطيب النهائي بما يطابق كود البناء السعودي ويوفر ضمانات ممتدة.',
          },
          {
            title: 'تسهيل التملك والاستشارات العقارية',
            desc: 'تقديم الاستشارات التخصصية لمساعدة الأسر في اختيار النموذج الأنسب، ومتابعة إجراءات التمويل البنكي.',
          },
        ],
      },
      homeContactCta: {
        title: { type: String, default: 'هل تبحث عن مستشارك العقاري الموثوق بالمنطقة الشرقية؟', trim: true },
        desc: {
          type: String,
          default: 'فريقنا الهندسي والتسويقي على أتم الاستعداد لمناقشة تطلعاتكم السكنية والإجابة على كافة الاستفسارات المتعلقة بالمشاريع والوحدات وتسهيلات التمويل البنكي.',
          trim: true,
        },
        buttonLabel: { type: String, default: 'احجز جلسة استشارية', trim: true },
      },
      aboutValues: {
        type: [{ title: { type: String, default: '' }, desc: { type: String, default: '' } }],
        default: () => [
          {
            title: 'الاستقلالية المعمارية',
            desc: 'كل وحدة سكنية مصممة بعدادات منفصلة ومداخل وكراجات خاصة تضمن الخصوصية الكاملة.',
          },
          {
            title: 'الجودة الإنشائية المستدامة',
            desc: 'التزام صارم باشتراطات كود البناء السعودي وتأمين شامل ضد العيوب الخفية يمتد إلى 10 سنوات.',
          },
          {
            title: 'الشفافية والموثوقية',
            desc: 'توثيق لكافة مراحل التنفيذ وضمانات المواد.',
          },
          {
            title: 'خدمات ما بعد البيع',
            desc: 'مرافقة مستمرة للعميل تشمل الصيانة المجانية في السنة الأولى وتأسيس وإدارة اتحاد الملاك لتيسير السكن.',
          },
        ],
      },
      servicesPageItems: {
        type: [{ title: { type: String, default: '' }, desc: { type: String, default: '' } }],
        default: () => [
          {
            title: 'التطوير العقاري السكني الشامل',
            desc: 'تخطيط وتنفيذ مجتمعات تاون هاوس حديثة بمعايير هندسية متقدمة تضمن الاستقلالية التامة للوحدة والمدخل والكراج.',
          },
          {
            title: 'التصميم المعماري الداخلي واستغلال الفراغات',
            desc: 'دراسات هندسية دقيقة لتوزيع المساحات تحقق أقصى درجات الراحة والخصوصية للعائلة، مع توظيف الأفنية السماوية (Sky Light) لتحقيق وفرة في الإنارة الطبيعية وتقليل استهلاك الطاقة.',
          },
          {
            title: 'المطابخ والتشطيبات الفاخرة المعتمدة',
            desc: 'توريد وتركيب مواد تشطيب عالية الجودة بشراكة مع كبرى العلامات المعتمدة، لضمان استدامة التمديدات والدهانات والعوازل مع شهادات ضمان موثقة وممتدة.',
          },
          {
            title: 'تأسيس البنية الذكية وحلول الأتمتة',
            desc: 'تجهيز الوحدات بالبنية التحتية اللازمة لدعم حلول المنازل الذكية، بما في ذلك أقفال الأبواب الإلكترونية، وأجهزة التحكم بالإضاءة والتكييف، وتأسيس شبكات الألياف البصرية.',
          },
        ],
      },
      contactPage: {
        title: { type: String, default: 'تواصل مع مُيسر', trim: true },
        desc: {
          type: String,
          default: 'نسعد بالإجابة على استفساراتكم وحجز مواعيد المعاينة الميدانية لمشاريعنا بالدمام والمنطقة الشرقية.',
          trim: true,
        },
      },
      notFound: {
        title: { type: String, default: 'الصفحة غير موجودة', trim: true },
        desc: {
          type: String,
          default: 'عذراً، الرابط الذي تحاول الوصول إليه غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح مشاريعنا.',
          trim: true,
        },
      },
    },
    isDemoPurged: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);

export default SiteSettings;
