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
import { useEffect } from 'react'

const SUPPORT_CHAT_SCRIPT_URL = 'https://chat.asjsa.com/embed/widget.js'
const SUPPORT_CHAT_CHANNEL_KEY = 'default'

declare global {
  interface Window {
    __acsLoaded?: boolean
    ACS_CONFIG?: { channelKey: string }
  }
}

/**
 * Loads the site's customer-service chat window, once per page load.
 *
 * The chat used to be started by a script inside the admin footer HTML; footer
 * HTML is now sanitized and can no longer run scripts, so it is loaded here.
 * `__acsLoaded` is the flag that script used, so the two never load it twice.
 */
export function useSupportChat(): void {
  useEffect(() => {
    if (window.__acsLoaded) return
    window.__acsLoaded = true
    window.ACS_CONFIG = { channelKey: SUPPORT_CHAT_CHANNEL_KEY }

    const script = document.createElement('script')
    script.src = SUPPORT_CHAT_SCRIPT_URL
    script.async = true
    document.body.appendChild(script)
  }, [])
}
