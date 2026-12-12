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
interface GridBackdropProps {
  /** 微微亮起的格子，按 [列, 行] 对齐到网格线。 */
  litCells: number[][]
}

/** 首屏与末屏共用的细网格背景，纯装饰；铺满最近的定位祖先。 */
export function GridBackdrop(props: GridBackdropProps) {
  return (
    <div
      className='packy-grid pointer-events-none absolute inset-0'
      aria-hidden='true'
    >
      {props.litCells.map(([column, row], index) => (
        <span
          key={`${column}-${row}`}
          className='packy-grid-cell absolute hidden md:block'
          style={{
            left: `calc(var(--grid-size) * ${column})`,
            top: `calc(var(--grid-size) * ${row})`,
            // 负延迟让几个格子错开明暗节奏
            animationDelay: `${index * -3.3}s`,
          }}
        />
      ))}
    </div>
  )
}
