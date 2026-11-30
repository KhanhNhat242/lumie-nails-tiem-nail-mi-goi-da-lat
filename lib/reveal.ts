import type { CSSProperties } from 'react'

/** style={rd(120)} → đặt --reveal-delay cho hiệu ứng [data-reveal] */
export function rd(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties
}
