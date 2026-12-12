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

import { cn } from '@/lib/utils'

import { Reveal } from './Reveal'

interface SectionProps {
  children: ReactNode
}

/** 第二至四屏的外壳：内容区宽度、左右留白与首屏一致。 */
export function Section(props: SectionProps) {
  return (
    <section
      className='flex flex-col justify-center'
      style={{ background: 'var(--bg-0)' }}
    >
      <div className='mx-auto flex w-full max-w-7xl flex-col px-5 py-20 md:px-8 lg:px-10 2xl:max-w-[90rem]'>
        {props.children}
      </div>
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
  /** 居中排版。 */
  centered?: boolean
}

/** 每屏顶部的小标签、标题与说明；传入的文案须已翻译。 */
export function SectionHeading(props: SectionHeadingProps) {
  return (
    <Reveal className={props.centered ? 'text-center' : ''}>
      <span
        className='text-xs font-medium tracking-widest uppercase'
        style={{ color: 'var(--primary)' }}
      >
        {props.eyebrow}
      </span>
      <h2
        className='mt-3 text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl lg:text-[2.75rem] 2xl:text-5xl'
        style={{ color: 'var(--text-0)' }}
      >
        {props.title}
      </h2>
      {props.subtitle ? (
        <p
          className={cn(
            'mt-4 max-w-3xl text-base leading-relaxed text-pretty lg:text-[1.0625rem] 2xl:text-lg',
            props.centered && 'mx-auto'
          )}
          style={{ color: 'var(--text-1)' }}
        >
          {props.subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}
