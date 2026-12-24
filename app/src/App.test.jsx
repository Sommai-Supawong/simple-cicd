import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from './App.jsx'

const key = 'ix-demo-v1'
const button = name => screen.getByRole('button', { name, exact: true })
const click = name => fireEvent.click(button(name))

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

it('starts in Thai, navigates, and restores English and light mode', () => {
  const { unmount } = render(<App />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sommai')
  expect(document.documentElement.lang).toBe('th')
  click('English')
  click('Switch theme')
  click('Practice')
  expect(screen.getByRole('heading', { name: 'Choose your interview category' })).toBeVisible()
  unmount()
  render(<App />)
  expect(document.body).toHaveClass('light')
  expect(document.documentElement.lang).toBe('en')
})

it('recovers a draft, preserves text and historical question language, and submits once', () => {
  vi.useFakeTimers()
  const answer = '<img src=x onerror=alert(1)>'
  localStorage.setItem(key, JSON.stringify({
    records: [], locale: 'th', draft: { c: 1, i: 0, a: [answer, ''], questionLocales: [null, null] },
  }))
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /ฝึกต่อจากเดิม/ }))
  const thaiQuestion = screen.getByRole('heading', { level: 1 }).textContent
  fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', ctrlKey: true })
  act(() => vi.advanceTimersByTime(1350))
  click('English')
  click('Use sample answer')
  click('Review answers')
  expect(screen.getByText(thaiQuestion)).toBeVisible()
  expect(screen.getByText(answer)).toBeVisible()
  expect(document.querySelector('img')).toBeNull()
  const submit = button('Submit interview')
  act(() => {
    submit.click()
    submit.click()
  })
  act(() => vi.advanceTimersByTime(3300))
  expect(screen.getByRole('heading', { name: 'Interview feedback' })).toBeVisible()
  const stored = JSON.parse(localStorage.getItem(key))
  expect(stored.records).toHaveLength(1)
  expect(stored.records[0].questionLocales).toEqual(['th', 'en'])
  expect(stored.draft).toBeUndefined()
})

it('filters history by localized aliases and category, retaining legacy records', () => {
  localStorage.setItem(key, JSON.stringify({ locale: 'en', records: [
    { c: 1, a: ['first', 'second'], date: '26 Nov 2026' },
    null,
    { c: 0, a: ['first', 'second'], date: '29 Nov 2026' },
  ] }))
  render(<App />)
  click('History')
  const list = within(document.getElementById('list'))
  expect(list.getAllByRole('button')).toHaveLength(2)
  fireEvent.change(screen.getByRole('textbox', { name: 'Search interviews' }), { target: { value: 'การตลาด' } })
  expect(list.getByRole('button')).toHaveTextContent('Marketing')
  fireEvent.change(screen.getByRole('combobox'), { target: { value: '0' } })
  expect(screen.getByText('No matching interviews.')).toBeVisible()
})

it('keeps draft edits usable when persistence fails', () => {
  localStorage.setItem(key, JSON.stringify({ locale: 'en', draft: { c: 0, i: 0, a: ['', ''] } }))
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage blocked') })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /Resume interview/ }))
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Still here' } })
  expect(screen.getByRole('textbox')).toHaveValue('Still here')
  expect(screen.getByText(/In tab/)).toBeVisible()
})
