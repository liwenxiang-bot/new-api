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
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

import { HERO_CARDS, type HeroCardVisual } from './data/content'
import { ICONS, type IconKey } from './Icons'

const BAR_HEIGHTS = [10, 16, 22, 14, 18, 24, 28]

/** 每行右侧的小型示意图表，纯装饰；动画定义在 packy-home.css。 */
const CARD_VISUALS: Record<HeroCardVisual, ReactNode> = {
  sparkline: (
    <svg width='80' height='32' viewBox='0 0 96 32' fill='none'>
      <path
        className='hero-spark-line'
        d='M2 22c8-6 14-8 21-3s12 6 19 1 12-12 22-12h22'
        pathLength='1'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <circle
        className='hero-spark-dot'
        cx='91'
        cy='8'
        r='3'
        fill='currentColor'
      />
    </svg>
  ),
  bars: (
    <svg width='80' height='32' viewBox='0 0 96 32' fill='currentColor'>
      {BAR_HEIGHTS.map((height, index) => (
        <rect
          key={height}
          className='hero-bar'
          x={16 + index * 12}
          y={30 - height}
          width='5'
          height={height}
          rx='2.5'
          opacity={0.45 + index * 0.09}
          style={{ animationDelay: `${index * 0.18}s` }}
        />
      ))}
    </svg>
  ),
  meter: (
    <span
      className='block h-2 w-20 overflow-hidden rounded-full'
      style={{ background: 'var(--border-strong)' }}
    >
      <span
        className='hero-meter-fill block h-full w-2/3 rounded-full'
        style={{ background: 'currentColor' }}
      />
    </span>
  ),
}

/** hero 右侧能力面板：一整块面板，三行之间用细线分隔。 */
export function HeroPanel() {
  const { t } = useTranslation()

  return (
    <ul
      className='hero-panel mx-auto w-full max-w-xl rounded-[28px] border px-6 py-2 backdrop-blur-xl sm:px-8'
      style={{
        borderColor: 'var(--border-strong)',
        background: 'var(--panel)',
      }}
    >
      {HERO_CARDS.map((card, index) => {
        const Icon = ICONS[card.icon as IconKey]
        return (
          <li
            key={card.title}
            className={cn(
              'flex items-center gap-4 py-6 sm:gap-5 lg:py-7',
              index > 0 && 'border-t'
            )}
            style={{ borderColor: 'var(--border)' }}
          >
            <span className='shrink-0' style={{ color: 'var(--primary)' }}>
              <Icon size={26} />
            </span>
            <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
              <span
                className='text-lg font-semibold'
                style={{ color: 'var(--text-0)' }}
              >
                {t(card.title)}
              </span>
              <span
                className='text-sm leading-relaxed text-pretty'
                style={{ color: 'var(--text-2)' }}
              >
                {t(card.desc)}
              </span>
            </div>
            <span
              className='hidden shrink-0 sm:block'
              style={{ color: 'var(--primary)' }}
              aria-hidden='true'
            >
              {CARD_VISUALS[card.visual]}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
