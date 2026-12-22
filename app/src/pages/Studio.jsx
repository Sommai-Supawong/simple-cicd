import OrbArt from '../components/OrbArt.jsx'
import { Button, CategoryIcon, Icon, Tag } from '../components/ui.jsx'
import { categories, content, formatDate } from '../data/content.js'

function CategoryGrid({ category, locale, onCategory }) {
  return (
    <div className="grid">
      {categories.map((name, i) => (
        <Button key={name} className={category === i ? 'tile selected' : 'tile'}
          onClick={() => onCategory(i)}>
          <div className="row"><CategoryIcon category={i} /><Icon name={category === i ? 'check' : 'up'} /></div>
          <h3>{name}</h3>
          <small>{content[locale].sub[i]}</small>
        </Button>
      ))}
    </div>
  )
}

function ResumeCard({ draft, t, onResume }) {
  return draft && (
    <section>
      <Button className="item" onClick={onResume}>
        <CategoryIcon category={draft.c} />
        <div>{t('resume')}<small>{categories[draft.c]} · {t('question', { n: draft.i + 1, total: 2 })}</small></div>
        <Icon name="go" />
      </Button>
    </section>
  )
}

function RecordList({ records, locale, t, onRecord }) {
  return records.map(record => (
    <Button key={record.index} className="item" onClick={() => onRecord(record.index)}>
      <CategoryIcon category={record.c} />
      <div>{categories[record.c]}<small>{formatDate(record.date, locale)} · {t('text')}</small></div>
      <span className="badge">{t('done')}</span>
      <b>82<small>/100</small></b>
      <Icon name="go" />
    </Button>
  ))
}

export function Home({ db, t, onNavigate, onCategory, onResume, onRecord }) {
  return (
    <>
      <div className="row welcome">
        <h1>{t('welcome', { name: db.name.split(' ')[0] })}</h1>
        <small>{t('completed', { n: db.records.length })}</small>
      </div>
      <div className="hero">
        <OrbArt home light={db.light} />
        <Tag><Icon name="star" />{t('ai')}</Tag>
        <h2>{t('hero')}<br /><span className="gradient">{t('hero2')}</span></h2>
        <p>{t('intro')}</p>
        <div className="tools">
          <Button onClick={() => onNavigate('Practice')}>{t('start')}<Icon name="go" /></Button>
          <small><Icon name="Practice" />{t('text')}</small>
        </div>
      </div>
      <ResumeCard draft={db.draft} t={t} onResume={onResume} />
      <section>
        <h2>{t('explore')}</h2>
        <CategoryGrid locale={db.locale} onCategory={onCategory} />
      </section>
      <section>
        <div className="row">
          <h2>{t('recent')}</h2>
          <Button className="link" onClick={() => onNavigate('History')}>{t('history')}<Icon name="go" /></Button>
        </div>
        {db.records.length ? (
          <RecordList records={db.records.slice(0, 2).map((record, index) => ({ ...record, index }))}
            locale={db.locale} t={t} onRecord={onRecord} />
        ) : <p>{t('empty')}</p>}
      </section>
    </>
  )
}

export function Practice({ db, t, onCategory, onResume, onStart }) {
  return (
    <>
      <h1>{t('choose')}</h1>
      <p>{t('chooseHelp')}</p>
      <div className="split">
        <CategoryGrid category={db.category} locale={db.locale} onCategory={onCategory} />
        <div className="panel">
          <Tag>{t('yourInterview')}</Tag>
          <h2 style={{ marginTop: 15 }}>{categories[db.category]}</h2>
          {[['format', 'text'], ['length', 'two'], ['feedback', 'rubric']].map(([key, value]) => (
            <div className="row" key={key}><small>{t(key)}</small>{t(value)}</div>
          ))}
          <Button onClick={onStart}>{t('reviewInterview')}<Icon name="go" /></Button>
        </div>
      </div>
      <ResumeCard draft={db.draft} t={t} onResume={onResume} />
    </>
  )
}

export function History({ db, t, search, setSearch, filter, setFilter, onResume, onRecord }) {
  const query = search.trim().toLowerCase()
  const records = db.records.flatMap((record, index) => {
    const { c, date } = record
    if (filter !== '' && c !== Number(filter)) return []
    const searchable = [categories[c], ...Object.values(content).flatMap(({ aliases, sub }) => [aliases[c], sub[c]]),
      formatDate(date, db.locale), t('text'), t('done'), '82/100'].join(' ').toLowerCase()
    return searchable.includes(query) ? [{ ...record, index }] : []
  })

  return (
    <>
      <h1>{t('historyTitle')}</h1>
      <ResumeCard draft={db.draft} t={t} onResume={onResume} />
      <section className="tools filters">
        <input id="search" aria-label={t('search')} placeholder={t('searchPlaceholder')}
          value={search} onChange={event => setSearch(event.target.value)} style={{ flex: 1, minWidth: 180 }} />
        <select id="category" aria-label={t('category')} value={filter} onChange={event => setFilter(event.target.value)}>
          <option value="">{t('all')}</option>
          {categories.map((name, i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </section>
      <div id="list">
        {records.length ? <RecordList records={records} locale={db.locale} t={t} onRecord={onRecord} />
          : <p>{t(db.records.length ? 'noMatch' : 'empty')}</p>}
      </div>
    </>
  )
}

export function Account({ t, name, onName, onSave, onTheme }) {
  return (
    <div className="narrow">
      <h1>{t('Account')}</h1>
      <form className="panel account-form" onSubmit={event => {
        event.preventDefault()
        if (!name.trim()) return event.currentTarget.elements.namedItem('name').focus()
        onSave(name.trim().replace(/\s+/g, ' '))
      }}>
        <label htmlFor="name">{t('name')}</label>
        <input id="name" name="name" style={{ marginTop: 10 }} maxLength={32}
          value={name} onChange={event => onName(event.target.value)} />
        <p>{t('profileHelp')}</p>
        <button type="submit" className="primary">{t('saveProfile')}</button>
      </form>
      <section className="panel">
        <div className="row"><h3>{t('appearance')}</h3><Button className="ghost" onClick={onTheme}>{t('theme')}</Button></div>
      </section>
    </div>
  )
}
