import * as React from 'react'
import { ChevronDown, Check, Search } from 'lucide-react'

interface SelectContextValue {
  value: string
  onValueChange: (value: string) => void
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  items: Map<string, string>
  registerItem: (val: string, label: string) => void
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

function useSelectContext() {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error('Select subcomponents must be used inside <Select>')
  return ctx
}

export function Select({
  value,
  onValueChange,
  children,
}: {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const itemsRef = React.useRef<Map<string, string>>(new Map())
  const [, forceTick] = React.useReducer(x => x + 1, 0)

  const registerItem = React.useCallback((val: string, label: string) => {
    if (itemsRef.current.get(val) !== label) {
      itemsRef.current.set(val, label)
      forceTick()
    }
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <SelectContext.Provider
      value={{
        value,
        onValueChange,
        open,
        setOpen,
        items: itemsRef.current,
        registerItem,
      }}
    >
      <div ref={containerRef} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useSelectContext()

  return (
    <button
      type="button"
      role="combobox"
      aria-expanded={open}
      onClick={() => setOpen(o => !o)}
      className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border bg-[#1A1922] px-3.5 py-2 font-body text-sm text-white transition-colors focus:outline-none focus-visible:border-[#F59E0B]/75 ${
        open
          ? 'border-[#F59E0B]/75'
          : 'border-white/[0.1] hover:border-white/25'
      } ${className}`}
      {...props}
    >
      <span className="truncate text-left">{children}</span>
      <ChevronDown
        size={15}
        className={`flex-shrink-0 text-white/50 transition-transform duration-150 ${
          open ? 'rotate-180 text-[#F59E0B]' : ''
        }`}
      />
    </button>
  )
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, items } = useSelectContext()
  const label = value ? items.get(value) ?? value : ''
  return (
    <span className={label ? 'text-white' : 'text-white/30'}>
      {label || placeholder || 'Select...'}
    </span>
  )
}

export function SelectContent({
  children,
  searchable = false,
  searchPlaceholder = 'Search...',
  className = '',
}: {
  children: React.ReactNode
  searchable?: boolean
  searchPlaceholder?: string
  className?: string
}) {
  const { open } = useSelectContext()
  const [query, setQuery] = React.useState('')

  React.useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  if (!open) {
    // Keep children mounted invisibly so SelectItem registers labels for initial/controlled values
    return <div className="hidden">{children}</div>
  }

  const filteredChildren =
    searchable && query.trim()
      ? React.Children.toArray(children).filter(child => {
          if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) {
            return true
          }
          const text = String(child.props.children ?? child.props.value ?? '').toLowerCase()
          return text.includes(query.trim().toLowerCase())
        })
      : children

  return (
    <div
      data-lenis-prevent
      className={`absolute left-0 top-full z-50 mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#1A1922] p-1 ${className}`}
    >
      {searchable && (
        <div className="relative mb-1 px-1 pt-1">
          <Search
            size={13}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full rounded-md border border-white/[0.08] bg-[#121117] pl-8 pr-3 font-body text-xs text-white placeholder:text-white/30 focus:border-[#F59E0B] focus:outline-none"
          />
        </div>
      )}
      <div
        data-lenis-prevent
        className="max-h-56 overflow-y-auto py-0.5"
      >
        {React.Children.count(filteredChildren) > 0 ? (
          filteredChildren
        ) : (
          <div className="px-3 py-2.5 font-body text-xs text-white/40">No matches found</div>
        )}
      </div>
    </div>
  )
}

export function SelectItem({
  value,
  children,
  className = '',
}: {
  value: string
  children: React.ReactNode
  className?: string
}) {
  const { value: selected, onValueChange, setOpen, registerItem } = useSelectContext()
  const label = typeof children === 'string' ? children : value

  React.useEffect(() => {
    registerItem(value, label)
  }, [value, label, registerItem])

  const isSelected = selected === value

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={() => {
        onValueChange(value)
        setOpen(false)
      }}
      className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left font-body text-sm transition-colors ${
        isSelected
          ? 'bg-[#F59E0B] text-[#121117] font-medium'
          : 'text-white/80 hover:bg-[#24222D] hover:text-white'
      } ${className}`}
    >
      <span className="truncate">{children}</span>
      {isSelected && <Check size={14} className="flex-shrink-0" />}
    </button>
  )
}

