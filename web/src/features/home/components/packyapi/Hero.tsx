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
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

import { Counter } from '../sections/stats'
import { CopyField } from './CopyField'
import { HERO, STATS, ENDPOINTS } from './data/content'
import { GridBackdrop } from './GridBackdrop'
import { HeroPanel } from './HeroPanel'
import { IconPlay, IconDoc, IconExternal } from './Icons'

interface HeroProps {
  baseUrl: string
  docsUrl: string
  primaryHref: '/keys' | '/sign-up' | '/sign-in'
}

/** 背景网格里微微亮起的格子，按 [列, 行] 对齐到网格线。 */
const LIT_GRID_CELLS = [
  [13, 2],
  [22, 12],
  [4, 13],
]

/** 数据行淡入的延迟；数字等淡入开始后再从 0 滚动。 */
const STATS_ENTRANCE_DELAY_MS = 300

const SECONDARY_BUTTON_CLASS =
  'flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium sm:gap-2 sm:px-5 sm:py-3 lg:text-base'

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  return (
    <section
      className='relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden'
      style={{ background: 'var(--bg-0)' }}
    >
      {/* 背景：细网格 + 左上角一团光晕 */}
      <div
        className='pointer-events-none absolute inset-0 overflow-hidden'
        aria-hidden='true'
      >
        <GridBackdrop litCells={LIT_GRID_CELLS} />
        <div
          className='absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full blur-3xl md:-top-48 md:-left-48 md:h-[640px] md:w-[640px]'
          style={{
            background:
              'radial-gradient(circle, var(--glow-1) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className='relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-24 pb-10 md:px-8 md:pt-28 md:pb-12 lg:px-10 2xl:max-w-[90rem]'>
        <div className='grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] xl:gap-20'>
          {/* 左列 */}
          <div className='flex min-w-0 flex-col gap-6 md:gap-7'>
            <span
              className='landing-fade-up self-start rounded-full border px-4 py-1.5 text-xs font-medium tracking-widest uppercase'
              style={{
                animationDelay: '0ms',
                borderColor:
                  'color-mix(in srgb, var(--primary) 45%, transparent)',
                color: 'var(--primary)',
              }}
            >
              {t(HERO.badge)}
            </span>

            <h1
              className='landing-fade-up text-4xl leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] xl:text-6xl 2xl:text-[4.25rem]'
              style={{ animationDelay: '60ms', color: 'var(--text-0)' }}
            >
              {t(HERO.titleLine1)}
              <br />
              <span className='shine-text'>{t(HERO.titleLine2)}</span>
            </h1>

            <p
              className='landing-fade-up max-w-2xl text-base leading-relaxed text-pretty lg:text-[1.0625rem] 2xl:text-lg'
              style={{ animationDelay: '120ms', color: 'var(--text-1)' }}
            >
              {t(HERO.subtitle)}
            </p>

            <div
              className='landing-fade-up'
              style={{ animationDelay: '180ms' }}
            >
              <CopyField
                label={t(HERO.baseUrlLabel)}
                value={props.baseUrl}
                endpoints={ENDPOINTS}
              />
            </div>

            <div
              className='landing-fade-up flex flex-wrap items-center gap-3'
              style={{ animationDelay: '240ms' }}
            >
              <Link
                to={props.primaryHref}
                className='flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:gap-2 sm:px-6 sm:py-3 lg:text-base'
                style={{ background: 'var(--primary)' }}
              >
                <IconPlay size={15} />
                {t(HERO.primaryCta)}
              </Link>
              <a
                href={props.docsUrl}
                target='_blank'
                rel='noreferrer'
                className={cn(
                  SECONDARY_BUTTON_CLASS,
                  'packy-secondary-button transition-colors'
                )}
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-0)',
                }}
              >
                <IconDoc size={15} />
                {t(HERO.secondaryCta)}
              </a>
              {HERO.tertiaryHref ? (
                <a
                  href={HERO.tertiaryHref}
                  target='_blank'
                  rel='noreferrer'
                  className={cn(
                    SECONDARY_BUTTON_CLASS,
                    'packy-secondary-button transition-colors'
                  )}
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-0)',
                  }}
                >
                  <IconExternal size={15} />
                  {t(HERO.tertiaryCta)}
                </a>
              ) : (
                <span
                  className={cn(SECONDARY_BUTTON_CLASS, 'cursor-default')}
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--text-2)',
                  }}
                >
                  <IconExternal size={15} />
                  {t(HERO.tertiaryCta)}
                </span>
              )}
            </div>

            <dl
              className='landing-fade-up grid grid-cols-[auto_auto_1fr] pt-3 sm:flex sm:flex-wrap sm:gap-y-4'
              style={{ animationDelay: `${STATS_ENTRANCE_DELAY_MS}ms` }}
            >
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    'flex flex-col-reverse justify-end gap-1.5 pr-3 sm:pr-12',
                    index > 0 && 'border-l pl-4 sm:pl-12'
                  )}
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <dt
                    className='text-xs lg:text-sm'
                    style={{ color: 'var(--text-2)' }}
                  >
                    {t(stat.label)}
                  </dt>
                  {/* data-final 让样式按最终数值预留宽度，滚动时旁边的文字不会被挤动 */}
                  <dd
                    className='stat-num stat-figure text-[1.625rem] font-bold sm:text-3xl lg:text-4xl'
                    style={{ color: 'var(--text-0)' }}
                    data-final={`${stat.end.toFixed(stat.decimals)}${stat.suffix}`}
                  >
                    <Counter
                      end={stat.end}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      duration={900}
                      delay={STATS_ENTRANCE_DELAY_MS}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 右列：能力面板 */}
          <div
            className='landing-fade-up min-w-0'
            style={{ animationDelay: '360ms' }}
          >
            <HeroPanel />
          </div>
        </div>
      </div>
    </section>
  )
}
