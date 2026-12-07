// Group headings for the project guarantees tab, following the client brochure's
// guarantee schedule. An item can carry its own `group` (the group id below, or the
// Arabic heading itself) from the dashboard; when it carries none, the brochure's
// own grouping is used to place it. Items that match nothing still render, under no
// heading, at the end, so the section never drops a guarantee.
//
// Older projects list the same brochure items in older wording (الطبالين for طبلون,
// سيفونات أفرنجي for سيفونات إفرنجي, عزل الأسقف for عزل أسقف, ألمنيوم for الألمنيوم).
// Titles are folded to a token set before matching, so those land under their real
// heading instead of the heading-less block at the end.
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

// Different word, same item. Keyed by a folded token, replaced before matching.
const TOKEN_SYNONYMS = {
  طبالين: 'طبلون',
  شاور: 'استحمام',
  wpc: 'خشب',
  فيبر: '',
  جلاس: '',
};

// Words that carry no meaning for matching: the schedule writes «ضمان X» and projects
// write «X», or the same item with the qualifier spelled out after a dash.
const IGNORED_TOKENS = new Set(['ضمان']);

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

const foldToken = (token) =>
  token
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ئ/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه')
    .toLowerCase();

const foldText = (value) =>
  String(value || '')
    .replace(DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ئ/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const stem = (token) => {
  if (token.length > 4 && token.endsWith('ات')) return token.slice(0, -2);
  if (token.length > 4 && (token.endsWith('ين') || token.endsWith('ون'))) return token.slice(0, -2);
  return token;
};

const tokenize = (value) =>
  String(value || '')
    .replace(DIACRITICS, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((raw) => (raw.length > 3 && raw.startsWith('ال') ? raw.slice(2) : raw))
    .map(foldToken)
    .map((token) => (token in TOKEN_SYNONYMS ? TOKEN_SYNONYMS[token] : token))
    .filter(Boolean)
    .map(stem)
    .filter((token) => token && !IGNORED_TOKENS.has(token));

const unique = (list) => [...new Set(list)];
const keyOf = (value) => unique(tokenize(value)).sort().join(' ');
const isSubset = (a, b) => a.every((token) => b.includes(token));

// An item's title can carry a qualifier after a dash («الهيكل الإنشائي — تأمين …»);
// the brochure item is the part before it.
const headOf = (value) => String(value || '').split(/[—–\-:|]/)[0];

const CANONICAL = [];
Object.entries(GROUP_TITLES).forEach(([groupId, titles]) => {
  titles.forEach((title) => {
    const tokens = unique(tokenize(title));
    CANONICAL.push({ groupId, key: tokens.slice().sort().join(' '), tokens });
  });
});

function matchGroup(value) {
  const tokens = unique(tokenize(value));
  if (tokens.length === 0) return null;
  const key = tokens.slice().sort().join(' ');

  const exact = CANONICAL.find((entry) => entry.key === key);
  if (exact) return exact.groupId;

  // The project's wording is the brochure title plus extra words
  // («لوحات التوزيع الكهربائي (الطبالين)»), or a shortened form of it
  // («خزانات ماء فيبر جلاس» against «خزانات ماء أرضية»).
  const longer = CANONICAL.find((entry) => isSubset(entry.tokens, tokens));
  if (longer) return longer.groupId;

  const shorter = CANONICAL.find((entry) => isSubset(tokens, entry.tokens));
  if (shorter) return shorter.groupId;

  return null;
}

// Older projects also carry the heading itself in the item's details line
// («ضمان الكهرباء — شامل 10 ماكينات»). When it is there, it is the dashboard's own
// grouping and it wins over anything inferred from the title.
const LABELS = Object.entries(GUARANTEE_GROUP_LABELS).map(([groupId, label]) => ({
  groupId,
  label: foldText(label),
}));

function groupFromDetails(details) {
  const text = foldText(headOf(details));
  if (!text) return null;
  const hit = LABELS.find((entry) => text === entry.label || text.startsWith(entry.label));
  return hit ? hit.groupId : null;
}

const CUSTOM_PREFIX = 'custom:';

function resolveGroupId(item) {
  const own = String(item?.group || '').trim();
  if (own) {
    if (GUARANTEE_GROUP_LABELS[own]) return own;
    const byLabel = Object.keys(GUARANTEE_GROUP_LABELS).find((id) => GUARANTEE_GROUP_LABELS[id] === own);
    return byLabel || `${CUSTOM_PREFIX}${own}`;
  }
  const fromDetails = groupFromDetails(item?.details);
  if (fromDetails) return fromDetails;
  const title = item?.title;
  return matchGroup(headOf(title)) || matchGroup(title) || null;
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
