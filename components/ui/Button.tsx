import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline' | 'light' | 'blush'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-paper shadow-soft hover:bg-ink/88 hover:shadow-soft-lg active:scale-[0.98]',
  outline: 'border border-ink text-ink bg-transparent hover:bg-ink hover:text-paper active:scale-[0.98]',
  light: 'bg-paper text-ink hover:bg-blush active:scale-[0.98]',
  blush: 'bg-blush text-ink hover:bg-blush-deep active:scale-[0.98]',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.95rem]',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = ''): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap',
    'transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out',
    variants[variant],
    sizes[size],
    extra,
  ].join(' ')
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }

export function ButtonLink({ variant, size, className = '', ...props }: LinkProps) {
  const external = typeof props.href === 'string' && /^https?:/.test(props.href)
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
      className={buttonClass(variant, size, className)}
    />
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }

export function Button({ variant, size, className = '', type = 'button', ...props }: BtnProps) {
  return <button type={type} {...props} className={buttonClass(variant, size, className)} />
}
