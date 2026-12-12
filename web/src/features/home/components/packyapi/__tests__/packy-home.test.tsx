/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or (at your
option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import { PackyHome } from '../packy-home'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' },
  }),
}))

vi.mock('@/hooks/use-status', () => ({
  useStatus: () => ({ status: null }),
}))

// Each page is a section holding one content block, as the real pages are.
vi.mock('../Hero', () => ({
  Hero: () => (
    <section>
      <div data-testid='hero' />
    </section>
  ),
}))
vi.mock('../Features', () => ({
  Features: () => (
    <section>
      <div data-testid='features' />
    </section>
  ),
}))
vi.mock('../HowItWorks', () => ({
  HowItWorks: () => <div data-testid='how-it-works' />,
}))
vi.mock('../Ecosystem', () => ({
  Ecosystem: () => <div data-testid='ecosystem' />,
}))
vi.mock('../Cta', () => ({ Cta: () => <div data-testid='cta' /> }))

/** jsdom has no layout: report a one-screen height and each page's height. */
function stubLayout(screenHeight: string, heroPageHeight: number) {
  vi.spyOn(window, 'getComputedStyle').mockImplementation(
    (element) =>
      ({
        minHeight: element.classList.contains('packy-page') ? screenHeight : '',
      }) as CSSStyleDeclaration
  )
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const holdsHero = this.querySelector('[data-testid="hero"]') !== null
      return { height: holdsHero ? heroPageHeight : 700 } as DOMRect
    }
  )
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  document.documentElement.classList.remove('packy-snap-enabled')
})

describe('PackyHome scroll behavior', () => {
  test('scopes the full-page snap mode to the landing page lifecycle', () => {
    render(<PackyHome isAuthenticated={false} />)

    expect(document.documentElement).toHaveClass('packy-snap-enabled')
    expect(document.querySelectorAll('.packy-page')).toHaveLength(5)

    cleanup()
    expect(document.documentElement).not.toHaveClass('packy-snap-enabled')
  })
})

describe('PackyHome one-screen fit', () => {
  test('shrinks only the page whose content is taller than one screen', () => {
    stubLayout('700px', 1000)

    render(<PackyHome isAuthenticated={false} />)

    expect(screen.getByTestId('hero').style.getPropertyValue('--fit')).toBe(
      '0.700'
    )
    expect(screen.getByTestId('features').style.getPropertyValue('--fit')).toBe(
      ''
    )
  })

  test('stops shrinking at the minimum scale when the window is very short', () => {
    stubLayout('700px', 2000)

    render(<PackyHome isAuthenticated={false} />)

    expect(screen.getByTestId('hero').style.getPropertyValue('--fit')).toBe(
      '0.600'
    )
  })

  test('leaves a tall page alone on layouts without a one-screen height', () => {
    stubLayout('auto', 1000)

    render(<PackyHome isAuthenticated={false} />)

    expect(screen.getByTestId('hero').style.getPropertyValue('--fit')).toBe('')
  })

  test('measures again when the window is resized', () => {
    stubLayout('700px', 700)
    render(<PackyHome isAuthenticated={false} />)
    const fitBeforeResize = screen
      .getByTestId('hero')
      .style.getPropertyValue('--fit')

    stubLayout('500px', 700)
    window.dispatchEvent(new Event('resize'))

    expect(fitBeforeResize).toBe('')
    expect(screen.getByTestId('hero').style.getPropertyValue('--fit')).toBe(
      '0.714'
    )
  })
})
