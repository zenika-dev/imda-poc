import { Link } from 'react-router-dom'
import { cva, type VariantProps } from 'class-variance-authority'

const button = cva(
  'inline-flex items-center justify-center rounded-base font-medium transition-colors duration-200',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-contrast hover:opacity-90',
        secondary: 'bg-secondary text-primary-contrast hover:opacity-90',
        outline: 'border border-primary text-primary hover:bg-primary hover:text-primary-contrast',
        ghost: 'text-primary hover:underline',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
)

type ButtonProps = VariantProps<typeof button> & {
  children: React.ReactNode
  to?: string
  href?: string
  onClick?: () => void
  className?: string
}

export function Button({ children, to, href, onClick, variant, size, className = '' }: ButtonProps) {
  const classes = button({ variant, size, className })
  if (to) return <Link to={to} className={classes}>{children}</Link>
  if (href) return <a href={href} className={classes}>{children}</a>
  return <button onClick={onClick} className={classes}>{children}</button>
}
