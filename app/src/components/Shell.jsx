import { useLayoutEffect, useRef } from 'react'
import { categories } from '../data/content.js'
import { Brand, Button, Icon } from './ui.jsx'

const nav = ['Home', 'Practice', 'History', 'Account']

function LanguageSwitcher({ t, locale, onLocale }) {
  return (
    <div className="languages" role="group" aria-label={t('language')}>
      {['th', 'en'].map(language => (
        <Button key={language} lang={language} aria-pressed={locale === language}
          onClick={() => onLocale(language)} className="">
          {language === 'th' ? 'ไทย' : 'English'}
        </Button>
      ))}
    </div>
  )
}

export function Header({ page, name, light, onTheme, onNavigate, onExit, ...language }) {
  const { t } = language
  const inSession = ['Session', 'Review', 'Busy'].includes(page)
  const initials = name.split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()

  return (
    <header>
      <div className="bar">
        <Button className="brand" onClick={inSession ? onExit : () => onNavigate('Home')}><Brand /></Button>
        {inSession ? <b className="sessionTitle">{t('session')}</b> : (
          <nav aria-label={t('title')}>
            {nav.map(view => (
              <Button key={view} className={page === view ? 'on' : ''}
                aria-current={page === view ? 'page' : undefined} onClick={() => onNavigate(view)}>
                <Icon name={view} />{t(view)}
              </Button>
            ))}
          </nav>
        )}
        <div className="tools">
          <LanguageSwitcher {...language} />
          <Button className="round" aria-label={t('theme')} onClick={onTheme}><Icon name={light ? 'moon' : 'sun'} /></Button>
          {inSession ? <Button className="ghost" onClick={onExit}>{t('exit')}</Button> : (
            <Button className="avatar" aria-label={t('Account')} onClick={() => onNavigate('Account')}>{initials}</Button>
          )}
        </div>
      </div>
    </header>
  )
}

export function ConfirmationDialog({ dialog, onCancel, onConfirm, ...language }) {
  const ref = useRef(null)
  const { t } = language

  useLayoutEffect(() => {
    const modal = ref.current
    modal.showModal()
    return () => modal.close()
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={event => {
      event.preventDefault()
      onCancel()
    }}>
      <h2 id="dialog-title">{dialog.category === undefined ? t(dialog.title) : categories[dialog.category]}</h2>
      <p>{t(dialog.body)}{dialog.warning && <><br /><br /><b>{t(dialog.warning)}</b></>}</p>
      <div className="tools">
        <LanguageSwitcher {...language} />
        <Button className="ghost" onClick={onCancel}>{t('cancel')}</Button>
        <Button onClick={() => { ref.current.close(); onConfirm() }}>{t(dialog.label)}</Button>
      </div>
    </dialog>
  )
}
