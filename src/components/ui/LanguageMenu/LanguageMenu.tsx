import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { VisuallyHidden } from '../VisuallyHidden'
import styles from './LanguageMenu.module.css'

export interface LanguageOption<T extends string = string> {
  /** Código do idioma (também vira o atributo `lang` do item). */
  code: T
  /** Nome escrito no próprio idioma: "Français". */
  label: string
  /** Código curto mostrado no botão: "FR". */
  short: string
}

export interface LanguageMenuProps<T extends string> {
  options: readonly LanguageOption<T>[]
  value: T
  onChange: (code: T) => void
  /** Nome acessível do botão, ex.: "Mudar idioma. Atual: English". */
  buttonLabel: string
  /** Nome acessível da lista/grupo, ex.: "Idioma". */
  menuLabel: string
  /** `dropdown`: botão + lista. `inline`: códigos lado a lado (menu do celular). */
  variant?: 'dropdown' | 'inline'
}

export function LanguageMenu<T extends string>({
  options,
  value,
  onChange,
  buttonLabel,
  menuLabel,
  variant = 'dropdown',
}: LanguageMenuProps<T>) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const menuId = useId()
  const current = options.find((o) => o.code === value) ?? options[0]

  const openAt = (index: number) => {
    setActive(index)
    setOpen(true)
  }

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }

  const choose = (code: T) => {
    onChange(code)
    close(true)
  }

  useEffect(() => {
    if (open) itemRefs.current[active]?.focus()
  }, [open, active])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const selected = Math.max(0, options.findIndex((o) => o.code === value))
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openAt(selected)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      openAt(options.length - 1)
    }
  }

  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const last = options.length - 1
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setActive((i) => (i === last ? 0 : i + 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setActive((i) => (i === 0 ? last : i - 1))
        break
      case 'Home':
        e.preventDefault()
        setActive(0)
        break
      case 'End':
        e.preventDefault()
        setActive(last)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        choose(options[active].code)
        break
      case 'Escape':
        e.preventDefault()
        close(true)
        break
      case 'Tab':
        close(false)
        break
    }
  }

  if (variant === 'inline') {
    return (
      <div className={styles.inline} role="group" aria-label={menuLabel}>
        {options.map((o) => (
          <button
            key={o.code}
            type="button"
            className={styles.inlineItem}
            aria-pressed={o.code === value}
            onClick={() => onChange(o.code)}
          >
            <span aria-hidden="true">{o.short}</span>
            <VisuallyHidden lang={o.code}>{o.label}</VisuallyHidden>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={buttonLabel}
        onClick={() => (open ? close(false) : openAt(Math.max(0, options.indexOf(current))))}
        onKeyDown={onButtonKey}
      >
        {current.short}
        <span className={styles.caret} aria-hidden="true" data-open={open} />
      </button>
      <ul
        id={menuId}
        role="menu"
        aria-label={menuLabel}
        className={styles.menu}
        hidden={!open}
        onKeyDown={onMenuKey}
      >
        {options.map((o, i) => (
          <li
            key={o.code}
            ref={(el) => {
              itemRefs.current[i] = el
            }}
            role="menuitemradio"
            aria-checked={o.code === value}
            tabIndex={i === active ? 0 : -1}
            lang={o.code}
            className={styles.item}
            onClick={() => choose(o.code)}
            onMouseEnter={() => setActive(i)}
          >
            {o.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
