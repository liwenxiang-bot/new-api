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
// 厂商图标：使用 @lobehub/icons（MIT 许可，AI 厂商图标集）的 SVG，
// 已复制到 public/providers/。彩色版自带配色；单色版用主题文字色渲染。

// 厂商名 → public/providers/ 下的文件名（小写）
const FILE: Record<string, string> = {
  OpenAI: 'openai',
  Claude: 'claude',
  Gemini: 'gemini',
  Grok: 'grok',
  DeepSeek: 'deepseek',
  Qwen: 'qwen',
  Moonshot: 'moonshot',
  Zhipu: 'zhipu',
  Volcengine: 'volcengine',
  Cohere: 'cohere',
  Minimax: 'minimax',
  Wenxin: 'wenxin',
  Spark: 'spark',
  Hunyuan: 'hunyuan',
  Midjourney: 'midjourney',
  Suno: 'suno',
  Azure: 'azure',
  Qingyan: 'qingyan',
  Xinference: 'xinference',
}

// 单色 logo（无 -color 版）：用 CSS mask 上主题文字色，保证深浅色都可见
const MONO = new Set(['OpenAI', 'Grok', 'Moonshot', 'Suno', 'Midjourney'])

interface ProviderIconProps {
  name: string
}

/** 厂商图标，纯装饰：厂商名由旁边的文字给出。 */
export function ProviderIcon(props: ProviderIconProps) {
  if (props.name === 'More') {
    return (
      <span
        aria-hidden='true'
        className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold sm:h-10 sm:w-10'
        style={{ color: 'var(--text-2)', border: '1px dashed var(--border)' }}
      >
        30+
      </span>
    )
  }

  const file = FILE[props.name]
  if (!file) {
    return (
      <span
        aria-hidden='true'
        className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold sm:h-10 sm:w-10'
        style={{ color: 'var(--text-2)', background: 'var(--bg-1)' }}
      >
        {props.name.slice(0, 2)}
      </span>
    )
  }

  const src = `${import.meta.env.BASE_URL}providers/${file}.svg`

  return (
    <span
      aria-hidden='true'
      className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10'
      style={{ background: 'var(--bg-1)' }}
    >
      {MONO.has(props.name) ? (
        // 单色图标：用 mask 染成主题文字色（深色背景显浅、浅色背景显深）
        <span
          style={{
            display: 'block',
            width: 22,
            height: 22,
            backgroundColor: 'var(--text-0)',
            WebkitMaskImage: `url(${src})`,
            maskImage: `url(${src})`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      ) : (
        <img src={src} alt='' width={22} height={22} loading='lazy' />
      )}
    </span>
  )
}
