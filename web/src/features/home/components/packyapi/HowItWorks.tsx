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
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

import { STEPS } from './data/content'
import { ICONS, type IconKey } from './Icons'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

interface TiltInProps {
  children: ReactNode
  rot: number
  tx: number
  delay: number
  className?: string
}

/**
 * 进场倾斜动画：卡片初始带倾斜(rot°)+横向偏移(tx)，
 * 进入视口后滑动归位到正位（复刻原站交替倾斜入场）。
 */
function TiltIn(props: TiltInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.25) setInView(true)
          else if (e.intersectionRatio === 0) setInView(false)
        })
      },
      { threshold: [0, 0.25] }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={props.className}
      style={{
        transform: inView
          ? 'rotate(0deg) translate(0,0)'
          : `rotate(${props.rot}deg) translate(${props.tx}px, 40px)`,
        opacity: inView ? 1 : 0,
        transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${props.delay}ms, opacity 0.6s ease ${props.delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {props.children}
    </div>
  )
}

/** 相邻两步入场的间隔：序号、连线、卡片按这个节奏依次出现。 */
const STEP_INTERVAL_MS = 450

const RAIL_COLOR = 'color-mix(in srgb, var(--primary) 60%, transparent)'

export function HowItWorks() {
  const { t } = useTranslation()

  return (
    <Section>
      <SectionHeading eyebrow={t(STEPS.eyebrow)} title={t(STEPS.title)} />

      <ol className='mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8 2xl:mt-16'>
        {STEPS.items.map((step, index) => {
          const Icon = ICONS[step.icon as IconKey]
          const isLast = index === STEPS.items.length - 1
          // 交替倾斜进场：1→右倒(-6°) 2→左倒(+6°) 3→右倒(-6°)，归位到正
          const leansRight = index % 2 === 0
          return (
            <li key={step.no} className='flex gap-4 md:flex-col md:gap-6'>
              {/* 大序号 + 连到下一步的线：手机上竖排在左侧，桌面横排在卡片上方；线的绘制动画见 packy-home.css */}
              <Reveal
                delay={index * STEP_INTERVAL_MS}
                className='flex w-10 shrink-0 flex-col items-center gap-3 md:w-auto md:flex-row md:gap-5'
              >
                <span
                  aria-hidden='true'
                  className='stat-num text-3xl leading-none font-bold md:text-5xl 2xl:text-6xl'
                  style={{ color: 'var(--text-0)' }}
                >
                  {step.no}
                </span>
                <span
                  aria-hidden='true'
                  className={cn(
                    'step-rail w-px flex-1 md:h-px md:w-auto',
                    isLast
                      ? 'hidden md:block'
                      : '-mb-3 md:-mr-1 md:mb-0 lg:-mr-3'
                  )}
                  style={{
                    background: isLast
                      ? `linear-gradient(to right, ${RAIL_COLOR}, transparent)`
                      : RAIL_COLOR,
                    transitionDelay: `${index * STEP_INTERVAL_MS + 150}ms`,
                  }}
                />
              </Reveal>

              <TiltIn
                rot={leansRight ? -6 : 6}
                tx={leansRight ? -60 : 60}
                delay={index * STEP_INTERVAL_MS}
                className='min-w-0 flex-1'
              >
                <div
                  className='step-card group flex h-full flex-col gap-4 rounded-2xl border p-6 lg:p-8 2xl:gap-5 2xl:p-10'
                  style={
                    {
                      borderColor: 'var(--border)',
                      background: 'var(--card)',
                      // hover 倾斜方向：1→右倒(-3°,右移) 2→左倒(+3°,左移) 3→右倒(-3°,右移)
                      '--hover-rot': `${leansRight ? -3 : 3}deg`,
                      '--hover-tx': `${leansRight ? 6 : -6}px`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    aria-hidden='true'
                    className='flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3'
                    style={{
                      background:
                        'color-mix(in srgb, var(--primary) 12%, transparent)',
                      color: 'var(--primary)',
                    }}
                  >
                    <Icon size={22} />
                  </span>
                  <h3
                    className='text-lg font-semibold lg:text-xl 2xl:text-2xl'
                    style={{ color: 'var(--text-0)' }}
                  >
                    {t(step.title)}
                  </h3>
                  <p
                    className='text-sm leading-relaxed text-pretty lg:text-base 2xl:text-lg'
                    style={{ color: 'var(--text-1)' }}
                  >
                    {t(step.desc)}
                  </p>
                </div>
              </TiltIn>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
