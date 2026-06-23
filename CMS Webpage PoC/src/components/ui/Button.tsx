import { Link } from 'react-router-dom'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  to?: string
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary-light',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
  ghost: 'text-primary hover:underline',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm tracking-widest',
  lg: 'px-8 py-4 text-base tracking-widest',
}

export function Button({
  children,
  href,
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
}: ButtonProps) {
  const classes = `inline-block uppercase font-medium transition-colors duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (to) {
    return <Link to={to} className={classes}>{children}</Link>
  }
  if (href) {
    return <a href={href} className={classes}>{children}</a>
  }
  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
