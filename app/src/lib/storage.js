import { categories, content } from '../data/content.js'

const storageKey = 'ix-demo-v1'

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const isCategory = value => Number.isInteger(value) && value >= 0 && value < categories.length
const isLocale = value => value === 'th' || value === 'en'

function normalizeInterview(value) {
  if (!isObject(value) || !isCategory(value.c) || !Array.isArray(value.a)) return undefined
  const questionLocales = Array.isArray(value.questionLocales) ? value.questionLocales : ['en', 'en']
  return {
    c: value.c,
    a: [0, 1].map(i => typeof value.a[i] === 'string' ? value.a[i] : ''),
    questionLocales: [0, 1].map(i => isLocale(questionLocales[i]) ? questionLocales[i] : null),
  }
}

export function readDatabase() {
  const defaults = {
    name: 'Jamie Davis',
    light: false,
    locale: 'th',
    records: [0, 1, 3, 2].map((c, i) => ({
      c,
      date: [29, 26, 23, 20][i] + ' Nov 2026',
      a: content.en.samples.map(samples => samples[c]),
      questionLocales: ['en', 'en'],
    })),
  }

  let stored
  try {
    stored = JSON.parse(window.localStorage.getItem(storageKey))
  } catch {
    // Use the demo defaults when storage is blocked or unreadable.
  }
  if (!isObject(stored)) stored = {}

  const draft = normalizeInterview(stored.draft)
  const records = Array.isArray(stored.records)
    ? stored.records.flatMap(record => {
        const interview = normalizeInterview(record)
        if (!interview || typeof record.date !== 'string') return []
        return [{ ...interview, date: record.date, ...(record.i === 1 ? { i: 1 } : {}) }]
      })
    : defaults.records

  return {
    name: typeof stored.name === 'string' && stored.name.trim() ? stored.name.trim() : defaults.name,
    light: stored.light === true,
    locale: isLocale(stored.locale) ? stored.locale : defaults.locale,
    category: isCategory(stored.category) ? stored.category : draft?.c ?? 0,
    records,
    ...(draft ? { draft: { ...draft, i: stored.draft.i === 1 ? 1 : 0 } } : {}),
  }
}

export function writeDatabase(db) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(db))
    return true
  } catch {
    return false
  }
}
