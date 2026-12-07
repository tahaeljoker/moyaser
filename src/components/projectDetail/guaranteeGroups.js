// Group headings for the project guarantees tab, following the client brochure's
// guarantee schedule. An item can carry its own `group` (the group id below, or the
// Arabic heading itself) from the dashboard; when it carries none, the brochure's
// own grouping is used to place it. Items that match nothing still render, under no
// heading, at the end, so the section never drops a guarantee.
export const GUARANTEE_GROUP_LABELS = {
  structure: 'الهيكل الإنشائي',
  electrical: 'ضمان الكهرباء',
  plumbing: 'ضمان السباكة',
  other: 'ضمانات أخرى',
};

const GROUP_TITLES = {
  structure: ['ضمان الهيكل الإنشائي', 'تقرير إشراف هندسي على جميع الأعمال الإنشائية'],
  electrical: ['أسلاك وكابلات', 'مفاتيح وأفياش', 'طبلون', 'إنارة', 'باب الكراج', 'مراوح شفط', 'سخانات', 'إنتركوم'],
  plumbing: [
    'تمديدات الصرف الصحي',
    'سيفونات إفرنجي',
    'خلاطات استحمام',
    'تمديدات داخلية حراري',
    'استشعار كمية الماء بالخزان',
    'شطافات',
    'خلاط مغاسل',
    'خزانات ماء علوية',
    'خزانات ماء أرضية',
  ],
  other: ['عزل مطابخ', 'عزل أسقف', 'أقفال ومسكات', 'أبواب خشب', 'أعمال حدادة', 'أقفال إلكترونية', 'عزل دورات مياه', 'الألمنيوم'],
};

const normalize = (value) => String(value || '').replace(/\s+/g, ' ').trim();

const GROUP_ID_BY_TITLE = new Map();
Object.entries(GROUP_TITLES).forEach(([groupId, titles]) => {
  titles.forEach((title) => GROUP_ID_BY_TITLE.set(normalize(title), groupId));
});

const CUSTOM_PREFIX = 'custom:';

function resolveGroupId(item) {
  const own = normalize(item?.group);
  if (own) {
    if (GUARANTEE_GROUP_LABELS[own]) return own;
    const byLabel = Object.keys(GUARANTEE_GROUP_LABELS).find((id) => GUARANTEE_GROUP_LABELS[id] === own);
    return byLabel || `${CUSTOM_PREFIX}${own}`;
  }
  return GROUP_ID_BY_TITLE.get(normalize(item?.title)) || null;
}

export function groupGuarantees(items) {
  const buckets = new Map();
  const ungrouped = [];

  (items || []).forEach((item) => {
    const groupId = resolveGroupId(item);
    if (!groupId) {
      ungrouped.push(item);
      return;
    }
    if (!buckets.has(groupId)) buckets.set(groupId, []);
    buckets.get(groupId).push(item);
  });

  const groups = [];
  Object.keys(GUARANTEE_GROUP_LABELS).forEach((groupId) => {
    if (!buckets.has(groupId)) return;
    groups.push({ id: groupId, label: GUARANTEE_GROUP_LABELS[groupId], items: buckets.get(groupId) });
    buckets.delete(groupId);
  });

  buckets.forEach((groupItems, groupId) => {
    const label = groupId.startsWith(CUSTOM_PREFIX) ? groupId.slice(CUSTOM_PREFIX.length) : groupId;
    groups.push({ id: groupId, label, items: groupItems });
  });

  if (ungrouped.length > 0) groups.push({ id: 'ungrouped', label: '', items: ungrouped });

  return groups;
}
