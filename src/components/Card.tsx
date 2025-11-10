import { ReactNode, HTMLAttributes } from 'react'
import './Card.css'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  clickable?: boolean
  padding?: 'none' | 'small' | 'medium' | 'large'
}

export function Card({
  children,
  clickable = false,
  padding = 'medium',
  className = '',
  ...props
}: CardProps) {
  const classNames = [
    'card',
    clickable && 'card-clickable',
    `card-padding-${padding}`,
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  )
}
