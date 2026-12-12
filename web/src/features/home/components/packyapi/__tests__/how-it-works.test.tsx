/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { HowItWorks } from '../HowItWorks'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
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

describe('HowItWorks', () => {
  test('presents the three steps as an ordered list in their working order', () => {
    render(<HowItWorks />)

    const list = screen.getByRole('list')
    const titles = within(list)
      .getAllByRole('listitem')
      .map(
        (item) => within(item).getByRole('heading', { level: 3 }).textContent
      )

    expect(list.tagName).toBe('OL')
    expect(titles).toEqual([
      'Integration Setup',
      'Smart Routing',
      'Continuous Insights',
    ])
  })

  test('hides the large step numerals from assistive technology because the list already carries the order', () => {
    render(<HowItWorks />)

    const numerals = ['01', '02', '03'].map((numeral) =>
      screen.getByText(numeral)
    )

    for (const numeral of numerals) {
      expect(numeral).toHaveAttribute('aria-hidden', 'true')
    }
  })
})
