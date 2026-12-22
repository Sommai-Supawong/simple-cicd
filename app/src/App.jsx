import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { ConfirmationDialog, Header } from './components/Shell.jsx'
import { content, translate } from './data/content.js'
import { Processing, Result, Review, Session } from './features/Interview.jsx'
import { readDatabase, writeDatabase } from './lib/storage.js'
import { Account, History, Home, Practice } from './pages/Studio.jsx'

export default function App() {
  const [{ db, saved }, setData] = useState(() => ({ db: readDatabase(), saved: true }))
  const currentDb = useRef(db)
  const [{ page, visit }, setView] = useState({ page: 'Home', visit: 0 })
  const [dialog, setDialog] = useState(null)
  const [job, setJob] = useState(null)
  const pendingJob = useRef(null)
  const [recordIndex, setRecordIndex] = useState(0)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [name, setName] = useState(db.name)
  const t = (key, params) => translate(db.locale, key, params)
  const title = t('title')

  function commit(update) {
    const next = update(currentDb.current)
    currentDb.current = next
    setData({ db: next, saved: writeDatabase(next) })
  }

  function navigate(next) {
    pendingJob.current = null
    setJob(null)
    setView(view => ({ page: next, visit: view.visit + 1 }))
    window.scrollTo(0, 0)
  }

  function changeDraft(update) {
    commit(data => ({ ...data, draft: update(data.draft) }))
  }

  function selectCategory(category) {
    commit(data => ({ ...data, category }))
    navigate('Practice')
  }

  function start() {
    setDialog({
      category: db.category,
      body: 'startHelp',
      warning: db.draft ? 'replaceDraftHelp' : null,
      label: db.draft ? 'replaceDraft' : 'startInterview',
      action: () => {
        changeDraft(() => ({ c: db.category, i: 0, a: ['', ''], questionLocales: [null, null] }))
        navigate('Session')
      },
    })
  }

  function exit() {
    setDialog({
      title: 'leaveTitle',
      body: saved ? 'leaveHelp' : 'leaveTab',
      label: 'saveExit',
      action: () => navigate('Home'),
    })
  }

  function updateAnswer(answer) {
    changeDraft(draft => ({ ...draft, a: draft.a.map((value, i) => i === draft.i ? answer : value) }))
  }

  function sample(focus) {
    const { c, i, a } = db.draft
    const fill = () => {
      const { locale } = currentDb.current
      updateAnswer(content[locale].samples[i][c])
      focus()
    }
    if (a[i].length) setDialog({ title: 'replaceTitle', body: 'replaceHelp', label: 'replace', action: fill })
    else fill()
  }

  function edit(i) {
    changeDraft(draft => ({ ...draft, i }))
    navigate('Session')
  }

  function process(kind, duration) {
    if (pendingJob.current) return
    const next = { kind, deadline: Date.now() + duration }
    pendingJob.current = next
    setJob(next)
    setView(view => ({ page: 'Busy', visit: view.visit + 1 }))
    window.scrollTo(0, 0)
  }

  function nextAnswer() {
    const { draft, locale } = currentDb.current
    if (dialog || pendingJob.current || !draft.a[draft.i].trim()) return
    changeDraft(value => ({
      ...value,
      questionLocales: value.questionLocales.map((language, i) => i === value.i ? language || locale : language),
    }))
    if (draft.i) navigate('Review')
    else process('preparing', 1350)
  }

  function openRecord(index) {
    setRecordIndex(index)
    navigate('Result')
  }

  function deleteRecord() {
    setDialog({
      title: 'deleteTitle',
      body: 'deleteHelp',
      label: 'delete',
      action: () => {
        commit(data => ({ ...data, records: data.records.filter((_, i) => i !== recordIndex) }))
        navigate('History')
      },
    })
  }

  const finish = useEffectEvent(completed => {
    if (pendingJob.current !== completed) return
    if (completed.kind === 'preparing') {
      edit(1)
      return
    }
    const date = new Date().toISOString()
    commit(({ draft, records, ...data }) => ({ ...data, records: [{ ...draft, date }, ...records] }))
    openRecord(0)
  })

  useEffect(() => {
    if (!job || dialog) return
    const timer = window.setTimeout(() => finish(job), Math.max(0, job.deadline - Date.now()))
    return () => window.clearTimeout(timer)
  }, [job, dialog])

  useLayoutEffect(() => {
    document.body.classList.toggle('light', db.light)
    return () => document.body.classList.remove('light')
  }, [db.light])

  useLayoutEffect(() => {
    document.documentElement.lang = db.locale
    document.title = title
  }, [db.locale, title])

  const language = {
    locale: db.locale,
    t,
    onLocale: locale => {
      if (locale !== db.locale) commit(data => ({ ...data, locale }))
    },
  }
  const switchTheme = () => commit(data => ({ ...data, light: !data.light }))
  const resume = () => navigate('Session')

  let screen
  switch (page) {
    case 'Practice':
      screen = <Practice db={db} t={t} onCategory={selectCategory} onResume={resume} onStart={start} />
      break
    case 'Session':
      screen = <Session db={db} t={t} saved={saved} onAnswer={updateAnswer} onSample={sample} onNext={nextAnswer} onEdit={edit} />
      break
    case 'Busy':
      screen = <Processing kind={job.kind} t={t} light={db.light} />
      break
    case 'Review':
      screen = <Review draft={db.draft} t={t} onEdit={edit} onSubmit={() => process('analyzing', 3300)} />
      break
    case 'Result':
      screen = <Result record={db.records[recordIndex]} locale={db.locale} t={t} onAgain={selectCategory}
        onDelete={deleteRecord} onHistory={() => navigate('History')} />
      break
    case 'History':
      screen = <History db={db} t={t} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter}
        onResume={resume} onRecord={openRecord} />
      break
    case 'Account':
      screen = <Account t={t} name={name} onName={setName} onTheme={switchTheme} onSave={value => {
        commit(data => ({ ...data, name: value }))
        setName(value)
        navigate('Home')
      }} />
      break
    default:
      screen = <Home db={db} t={t} onNavigate={navigate} onCategory={selectCategory} onResume={resume} onRecord={openRecord} />
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        {db.locale === 'th' ? '????????????????????' : 'Skip to content'}
      </a>
      <Header page={page} name={db.name} light={db.light} onTheme={switchTheme}
        onNavigate={navigate} onExit={exit} {...language} />
      <main id="main-content" tabIndex={-1} key={visit}>
        {screen}
        <div className="foot">{t('footer')}</div>
      </main>
      {dialog && <ConfirmationDialog dialog={dialog} onCancel={() => setDialog(null)} onConfirm={() => {
        setDialog(null)
        dialog.action()
      }} {...language} />}
    </>
  )
}
