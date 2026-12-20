import { sections, normalizePart } from './data/index.js';

const validSections = new Set(sections.map((section) => section.id));

export function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '') || 'inicio';
  const [path, queryString = ''] = raw.split('?');
  const section = validSections.has(path) ? path : 'inicio';
  const params = new URLSearchParams(queryString);
  const entity = params.get('entidad');
  const [type, id] = entity?.includes(':') ? entity.split(':') : [];
  const part = params.has('parte') ? normalizePart(params.get('parte')) : getStoredPart();
  return { section, part, anchor: params.get('ancla'), entity: type && id ? { type, id } : null };
}

export function routeHash(section, entity = null, extra = {}) {
  const params = new URLSearchParams();
  const part = normalizePart(extra.part || getStoredPart());
  if (part && part !== 'all') params.set('parte', part);
  else if (extra.part === 'all') params.set('parte', 'all');
  if (entity) params.set('entidad', `${entity.type}:${entity.id}`);
  Object.entries(extra).forEach(([key, value]) => {
    if (key === 'part' || key === 'parte' || value == null || value === '') return;
    params.set(key, value);
  });
  const query = params.toString();
  return `#/${section}${query ? `?${query}` : ''}`;
}

const PART_KEY = 'dune-part';
const PART_PREF_KEY = 'dune-part-preference-set';

export function getStoredPart() {
  try { return normalizePart(localStorage.getItem(PART_KEY) || 'all'); } catch { return 'all'; }
}

export function hasPartPreference() {
  try { return localStorage.getItem(PART_PREF_KEY) === '1'; } catch { return false; }
}

export function setStoredPart(part) {
  try {
    localStorage.setItem(PART_KEY, normalizePart(part));
    localStorage.setItem(PART_PREF_KEY, '1');
  } catch {}
}

export function navigate(section, entity = null, extra = {}) {
  window.location.hash = routeHash(section, entity, extra).slice(1);
}
