import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

const profile = 'https://github.com/Sommai-Supawong'

function mockSystemTheme(dark) {
  const preference = new EventTarget()
  preference.matches = dark
  vi.stubGlobal('matchMedia', vi.fn(() => preference))
  return preference
}

beforeEach(() => mockSystemTheme(false))

afterEach(() => {
  cleanup()
  localStorage.clear()
  delete document.documentElement.dataset.theme
  vi.unstubAllGlobals()
})

describe('Portfolio', () => {
  it('renders the portfolio, navigation and corresponding sections', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Sommai Supawong' })).toBeInTheDocument()
    expect(screen.getByText('Software Engineering Student')).toBeInTheDocument()

    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })
    for (const link of within(navigation).getAllByRole('link')) {
      expect(document.querySelector(link.hash)).toBeInTheDocument()
    }
    expect(within(navigation).getAllByRole('link').map((link) => link.textContent))
      .toEqual(['Home', 'About', 'Skills', 'Projects', 'Contact'])
    expect(screen.getByRole('link', { name: 'View Projects' })).toHaveAttribute('href', '#projects')
  })

  it('lists the featured projects with their repositories and current status', () => {
    render(<App />)
    const projects = screen.getByRole('region', { name: 'Featured projects' })
    expect(within(projects).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent))
      .toEqual(['InterviewX', 'VERSPORT', 'Simple CI/CD Portfolio'])
    expect(within(projects).getByText('In progress').closest('article')).toHaveTextContent('VERSPORT')
    expect(within(projects).getByRole('link', { name: 'View InterviewX repository' }))
      .toHaveAttribute('href', `${profile}/InterviewX-demo-uxui`)
    expect(within(projects).getByRole('link', { name: 'View Simple CI/CD Portfolio repository' }))
      .toHaveAttribute('href', `${profile}/simple-cicd`)
  })

  it('links to the GitHub profile and actual workflow runs', () => {
    render(<App />)
    for (const link of screen.getAllByRole('link', { name: /^GitHub( Profile)?$/ })) {
      expect(link).toHaveAttribute('href', profile)
    }
    expect(screen.getByRole('link', { name: 'View GitHub Actions' }))
      .toHaveAttribute('href', `${profile}/simple-cicd/actions`)
  })

  it('follows the system preference until a theme is chosen and restores that choice', async () => {
    mockSystemTheme(true)
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(localStorage.getItem('portfolio-theme')).toBe('light')

    unmount()
    render(<App />)
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })

  it('opens the mobile menu and closes it after navigation or Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menu = document.getElementById('mobile-menu')
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(menu).toHaveAttribute('hidden')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(within(menu).getByRole('link', { name: 'Contact' }))
    expect(window.location.hash).toBe('#contact')
    expect(screen.getByRole('region', { name: 'Get in touch' })).toHaveFocus()
    expect(menu).toHaveAttribute('hidden')

    await user.click(toggle)
    within(menu).getByRole('link', { name: 'About' }).focus()
    await user.keyboard('{Escape}')
    expect(menu).toHaveAttribute('hidden')
    expect(toggle).toHaveFocus()
  })
})
