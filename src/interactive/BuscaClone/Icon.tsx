import type { IconName } from './types'

/** Ícones de traço, no espírito dos do Busca Legislação (24×24). */
const PATHS: Record<IconName | 'search' | 'chevron' | 'chevronRight' | 'info' | 'back' | 'calendar' | 'folder' | 'bookmark' | 'pdf' | 'external' | 'close', string> = {
  constituicao: 'M6 3h12v18H6zM9 8h6M12 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  lei: 'M12 4v16M5 8h14M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0zM8 20h8',
  resolucao: 'M14 4l6 6-3 3-6-6zM11 7l-7 7 3 3 7-7M4 20h9',
  portaria: 'M8 4h8v3H8zM6 6h12v15H6zM9 14l2 2 4-4',
  decreto: 'M7 3h10v18H7zM10 7h4M10 11h4M10 15h2M5 6v15h10',
  instrucao: 'M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4',
  edital: 'M4 10v4h3l7 5V5L7 10zM18 9a4 4 0 0 1 0 6',
  consulta: 'M4 7h7M4 12h5M4 17h7M16 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18.5 14.5L21 17',
  regulamento: 'M5 4h11v16H5zM8 8h5M8 12h5M16 7h3v13H8',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4',
  chevron: 'M7 10l5 5 5-5',
  chevronRight: 'M10 7l5 5-5 5',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 8v.5',
  back: 'M19 12H5M11 6l-6 6 6 6',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  folder: 'M3 6h6l2 2h10v11H3z',
  bookmark: 'M7 4h10v17l-5-4-5 4z',
  pdf: 'M8 3h8v4h4v14H8zM4 7h4v14h8',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  close: 'M6 6l12 12M18 6L6 18',
}

export function Icon({ name, size = 20, filled = false }: { name: keyof typeof PATHS; size?: number; filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
