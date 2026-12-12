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
import { useTranslation } from 'react-i18next'

import { FEATURES } from './data/content'
import { ICONS, type IconKey } from './Icons'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

export function Features() {
  const { t } = useTranslation()

  return (
    <Section>
      <SectionHeading
        eyebrow={t(FEATURES.eyebrow)}
        title={t(FEATURES.title)}
        subtitle={t(FEATURES.subtitle)}
      />

      <ul className='mt-10 grid gap-5 md:grid-cols-2 lg:gap-6 2xl:mt-14 2xl:gap-8'>
        {FEATURES.items.map((feature, index) => {
          const Icon = ICONS[feature.icon as IconKey]
          return (
            <li key={feature.title}>
              <Reveal delay={index * 90} className='h-full'>
                <div
                  className='group flex h-full flex-col gap-4 rounded-2xl border p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1.5 lg:p-7 2xl:gap-5 2xl:p-9'
                  style={{
                    borderColor: 'var(--border)',
                    background: 'var(--card)',
                  }}
                >
                  <div className='flex items-center gap-4'>
                    <span
                      aria-hidden='true'
                      className='flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3'
                      style={{
                        background:
                          'color-mix(in srgb, var(--primary) 12%, transparent)',
                        color: 'var(--primary)',
                      }}
                    >
                      <Icon size={22} />
                    </span>
                    <h3
                      className='min-w-0 text-xl font-semibold text-balance lg:text-2xl 2xl:text-[1.75rem]'
                      style={{ color: 'var(--text-0)' }}
                    >
                      {t(feature.title)}
                    </h3>
                  </div>
                  <p
                    className='text-sm leading-relaxed text-pretty lg:text-base 2xl:text-lg'
                    style={{ color: 'var(--text-1)' }}
                  >
                    {t(feature.desc)}
                  </p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
