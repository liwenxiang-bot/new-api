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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { api } from '@/lib/api'
import { useNotificationStore } from '@/stores/notification-store'

import { useNotifications } from '../use-notifications'

let queryClient: QueryClient

beforeEach(() => {
  useNotificationStore.setState({ lastReadNotice: '', readAnnouncementKeys: [] })
  queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  queryClient.setQueryData(['status'], {
    announcements_enabled: true,
    announcements: [
      { id: 1, content: 'New group online' },
      { id: 2, content: 'Model retired' },
    ],
  })
  vi.spyOn(api, 'get').mockResolvedValue({
    data: { success: true, data: 'Site notice' },
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  queryClient.clear()
})

function renderNotifications() {
  return renderHook(() => useNotifications(), {
    wrapper: (props: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        {props.children}
      </QueryClientProvider>
    ),
  })
}

describe('message center default tab', () => {
  it('opens on announcements and marks them read when no tab was chosen', async () => {
    const { result } = renderNotifications()
    await waitFor(() => expect(result.current.notice).toBe('Site notice'))
    expect(result.current.activeTab).toBe('announcements')
    expect(result.current.unreadAnnouncementsCount).toBe(2)

    act(() => result.current.setPopoverOpen(true))

    expect(result.current.popoverOpen).toBe(true)
    expect(result.current.activeTab).toBe('announcements')
    expect(result.current.unreadAnnouncementsCount).toBe(0)
    expect(result.current.unreadNoticeCount).toBe(0)
  })

  it('keeps the notice tab after the user switches to it and reopens', async () => {
    const { result } = renderNotifications()
    await waitFor(() => expect(result.current.notice).toBe('Site notice'))

    act(() => result.current.setActiveTab('notice'))
    act(() => result.current.setPopoverOpen(false))
    act(() => result.current.setPopoverOpen(true))

    expect(result.current.activeTab).toBe('notice')
  })
})
