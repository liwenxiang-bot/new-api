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
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import { Hero } from '../Hero'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@tanstack/react-router', () => ({
  Link: (props: { to: string; className?: string; children: ReactNode }) => (
    <a href={props.to} className={props.className}>
      {props.children}
    </a>
  ),
}))

function renderHero(primaryHref: '/keys' | '/sign-up' | '/sign-in') {
  return render(
    <Hero
      baseUrl='https://gateway.example.com'
      docsUrl='https://docs.example.com'
      primaryHref={primaryHref}
    />
  )
}

/** Reports every observed element as fully visible straight away. */
class VisibleIntersectionObserver {
  private readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }

  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    )
  }

  unobserve() {}
  disconnect() {}
}

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Hero', () => {
  test('pairs each headline figure with its label when the stats render', () => {
    renderHero('/sign-up')

    const labels = screen.getAllByRole('term').map((term) => term.textContent)
    const values = screen
      .getAllByRole('definition')
      .map((definition) => definition.textContent)

    expect(labels).toEqual([
      'Supported Models',
      'SLA Availability',
      'Multi-Region Nodes',
    ])
    expect(values).toEqual(['30+', '99.9%', '7'])
  })

  test('counts the headline figures up from zero to their final values when motion is allowed', () => {
    vi.useFakeTimers({
      toFake: [
        'setTimeout',
        'clearTimeout',
        'setInterval',
        'clearInterval',
        'performance',
      ],
    })
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    vi.stubGlobal('IntersectionObserver', VisibleIntersectionObserver)
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) =>
      setTimeout(() => callback(performance.now()), 16)
    )
    vi.stubGlobal('cancelAnimationFrame', (handle: number) =>
      clearTimeout(handle)
    )
    const shownFigures = () =>
      screen.getAllByRole('definition').map((figure) => figure.textContent)

    renderHero('/sign-up')
    const figuresAtStart = shownFigures()
    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(figuresAtStart).toEqual(['0+', '0%', '0'])
    expect(shownFigures()).toEqual(['30+', '99.9%', '7'])
  })

  test('lists the three capabilities and hides their icons and charts from assistive technology', () => {
    renderHero('/sign-up')

    const items = screen.getAllByRole('listitem')

    expect(items).toHaveLength(3)
    expect(within(items[0]).getByText('Real-Time Routing')).toBeVisible()
    expect(within(items[1]).getByText('Unified Monitoring')).toBeVisible()
    expect(within(items[2]).getByText('Smart Rate Limiting')).toBeVisible()
    const graphics = items.flatMap((item) => [...item.querySelectorAll('svg')])
    expect(graphics.length).toBeGreaterThanOrEqual(5)
    for (const graphic of graphics) {
      expect(graphic.closest('[aria-hidden="true"]')).not.toBeNull()
    }
  })

  test.each(['/keys', '/sign-up', '/sign-in'] as const)(
    'sends the primary action to %s when that is the visitor route',
    (primaryHref) => {
      renderHero(primaryHref)

      expect(screen.getByRole('link', { name: 'Get API Key' })).toHaveAttribute(
        'href',
        primaryHref
      )
    }
  )

  test('opens the docs in a new tab and keeps the unconfigured business entry inert', () => {
    renderHero('/sign-up')

    const docs = screen.getByRole('link', { name: 'Docs' })

    expect(docs).toHaveAttribute('href', 'https://docs.example.com')
    expect(docs).toHaveAttribute('target', '_blank')
    expect(screen.getByText('Business Cooperation')).toBeVisible()
    expect(
      screen.queryByRole('link', { name: 'Business Cooperation' })
    ).toBeNull()
  })

  test('copies the base URL and confirms it when the copy button is pressed', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
    renderHero('/sign-up')

    const field = screen.getByRole('textbox', { name: 'Base URL' })
    expect(field).toHaveValue('https://gateway.example.com')
    expect(field).toHaveAttribute('readonly')

    fireEvent.click(screen.getByRole('button', { name: 'Copy' }))

    expect(await screen.findByText('Copied')).toBeVisible()
    expect(writeText).toHaveBeenCalledWith('https://gateway.example.com')
  })
})
