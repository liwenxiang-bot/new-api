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

import { Features } from '../Features'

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

describe('Features', () => {
  test('lists the four core values under the section heading', () => {
    render(<Features />)

    const titles = within(screen.getByRole('list'))
      .getAllByRole('listitem')
      .map(
        (item) => within(item).getByRole('heading', { level: 3 }).textContent
      )

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Give Teams Reliable Access to AI Models and Bring AI Innovation to Life Faster'
    )
    expect(titles).toEqual([
      'One Entry Point, Fast Connections',
      'Full-Stack Observability and Risk Control',
      'On-Demand Scaling and Cost Optimization',
      'A Developer-Friendly Experience',
    ])
  })

  test('hides every card icon from assistive technology', () => {
    render(<Features />)

    const icons = screen.getByRole('list').querySelectorAll('svg')

    expect(icons).toHaveLength(4)
    for (const icon of icons) {
      expect(icon.closest('[aria-hidden="true"]')).not.toBeNull()
    }
  })
})
