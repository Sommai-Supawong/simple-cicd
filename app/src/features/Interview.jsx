import { useRef } from 'react'
import OrbArt from '../components/OrbArt.jsx'
import { Button, Icon, Tag } from '../components/ui.jsx'
import { categories, content, formatDate, question, scores } from '../data/content.js'

function Composer({ answer, t, saved, lastQuestion, input, onAnswer, onNext }) {
  return (
    <div className="compose">
      <textarea id="answer" ref={input} aria-label={t('answer')} maxLength={3000}
        placeholder={t('placeholder')} value={answer} onChange={event => onAnswer(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault()
            onNext()
          }
        }} />
      <div className="row">
        <small id="status" role="status">{answer.length} / 3000{answer && ' · ' + t(saved ? 'saved' : 'inTab')}</small>
        <Button disabled={!answer.trim()} onClick={onNext}>{t(lastQuestion ? 'review' : 'send')}<Icon name="go" /></Button>
      </div>
    </div>
  )
}

export function Session({ db, t, saved, onAnswer, onSample, onNext, onEdit }) {
  const input = useRef(null)
  const { c, i, a, questionLocales } = db.draft
  return (
    <div className="room">
      <div className="row"><small>{categories[c]}</small><small>{t('question', { n: i + 1, total: 2 })}</small></div>
      <div className="stage"><OrbArt light={db.light} /></div>
      <Tag><Icon name="star" />{t('interviewer')}</Tag>
      <h1>{question(c, i, questionLocales[i] || db.locale)}</h1>
      <div className="narrow">
        <Button className="link" onClick={() => onSample(() => input.current?.focus())}><Icon name="star" />{t('sample')}</Button>
        <Composer answer={a[i]} t={t} saved={saved} lastQuestion={i === 1} input={input}
          onAnswer={onAnswer} onNext={onNext} />
        {i ? <Button className="link" onClick={() => onEdit(0)}>{t('previous')}</Button> : <small>{t('shortcut')}</small>}
      </div>
    </div>
  )
}

export function Processing({ kind, t, light }) {
  return (
    <div className="room busy" role="status">
      <div className="stage"><OrbArt light={light} busy /></div>
      <h1>{t(kind)}</h1>
      <small>{t('processing')}</small>
    </div>
  )
}

function Answers({ record, t, onEdit }) {
  return record.a.map((answer, i) => (
    <section className="panel" key={i}>
      <div className="row">
        <Tag>{t('question', { n: i + 1, total: 2 })}</Tag>
        {onEdit && <Button className="link" onClick={() => onEdit(i)}>{t('edit')}</Button>}
      </div>
      <h3>{question(record.c, i, record.questionLocales[i] || 'en')}</h3>
      <div className="answer">{answer}</div>
    </section>
  ))
}

export function Review({ draft, t, onEdit, onSubmit }) {
  return (
    <div className="narrow">
      <h1>{t('reviewTitle')}</h1>
      <p>{categories[draft.c]} · {t('reviewHelp')}</p>
      <Answers record={draft} t={t} onEdit={onEdit} />
      <div className="tools actions">
        <Button className="ghost" onClick={() => onEdit(1)}>{t('back')}</Button>
        <Button onClick={onSubmit}>{t('submit')}<Icon name="go" /></Button>
      </div>
    </div>
  )
}

export function Result({ record, locale, t, onAgain, onDelete, onHistory }) {
  return (
    <div className="narrow">
      <h1>{t('result')}</h1>
      <p>{categories[record.c]} · {formatDate(record.date, locale)} · {t('sampleResult')}</p>
      <div className="panel center">
        <Tag>{t('overall')}</Tag>
        <div className="ring"><b>82<small>{t('outOf')}</small></b></div>
        <h2>{t('resultTitle')}</h2>
        <p>{t('resultHelp')}</p>
        <small>{t('disclaimer')}</small>
      </div>
      <section className="panel">
        <h2>{t('breakdown')}</h2>
        <p>{t('breakdownHelp')}</p>
        {content[locale].criteria.map((criterion, i) => (
          <details key={i}>
            <summary>
              {criterion}<span style={{ float: 'right' }}>{scores[i]}/100</span>
              <div className="track"><div style={{ width: scores[i] + '%' }} /></div>
            </summary>
            <p>{content[locale].tips[i]}</p>
          </details>
        ))}
      </section>
      <section>
        <div className="row"><h2>{t('responses')}</h2><Button onClick={() => onAgain(record.c)}>{t('again')}</Button></div>
        <Answers record={record} t={t} />
      </section>
      <div className="tools actions">
        <Button className="ghost" onClick={onDelete}>{t('deleteSession')}</Button>
        <Button className="ghost" onClick={onHistory}>{t('history')}</Button>
      </div>
    </div>
  )
}
