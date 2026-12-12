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
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { Cta } from '../Cta'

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

class IntersectionObserverStub {
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', IntersectionObserverStub)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('Cta', () => {
  test('draws the grid backdrop behind the card and hides it from assistive technology', () => {
    const view = render(
      <Cta docsUrl='https://docs.example.com' primaryHref='/sign-up' />
    )

    const section = view.container.querySelector('section')
    const backdrop = section?.firstElementChild
    const heading = screen.getByRole('heading', { level: 2 })

    expect(backdrop?.getAttribute('aria-hidden')).toBe('true')
    expect(backdrop?.contains(heading)).toBe(false)
    expect(backdrop?.querySelectorAll('span').length).toBeGreaterThan(0)
  })

  test('keeps the primary and docs actions reachable above the backdrop', () => {
    render(<Cta docsUrl='https://docs.example.com' primaryHref='/sign-in' />)

    const links = screen.getAllByRole('link').map((link) => ({
      href: link.getAttribute('href'),
      target: link.getAttribute('target'),
    }))

    expect(links).toContainEqual({ href: '/sign-in', target: null })
    expect(links).toContainEqual({
      href: 'https://docs.example.com',
      target: '_blank',
    })
  })
})
