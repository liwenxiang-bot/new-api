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
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, test } from 'vitest'

import { useSupportChat } from '../use-support-chat'

const WIDGET_SELECTOR = 'script[src="https://chat.asjsa.com/embed/widget.js"]'

function ChatHost() {
  useSupportChat()
  return null
}

afterEach(() => {
  cleanup()
  document.querySelectorAll(WIDGET_SELECTOR).forEach((node) => node.remove())
  delete window.__acsLoaded
  delete window.ACS_CONFIG
})

describe('useSupportChat', () => {
  test('adds the chat widget script with its channel when a page mounts', () => {
    render(<ChatHost />)

    expect(document.body.querySelectorAll(WIDGET_SELECTOR)).toHaveLength(1)
    expect(window.ACS_CONFIG).toEqual({ channelKey: 'default' })
  })

  test('keeps a single widget script when several pages mount in turn', () => {
    render(<ChatHost />)
    cleanup()
    render(<ChatHost />)

    expect(document.body.querySelectorAll(WIDGET_SELECTOR)).toHaveLength(1)
  })

  test('adds nothing when the chat was already started on this page', () => {
    window.__acsLoaded = true

    render(<ChatHost />)

    expect(document.body.querySelectorAll(WIDGET_SELECTOR)).toHaveLength(0)
  })
})
