import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'wine' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps =
  | (SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never })
  | (SharedProps & { to: string; onClick?: MouseEventHandler<HTMLAnchorElement>; href?: never })
  | (SharedProps & { href: string; target?: string; rel?: string; to?: never });

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} className={classes} onClick={rest.onClick}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const isExternal = rest.target === '_blank';
    return (
      <a
        href={rest.href}
        target={rest.target}
        rel={isExternal ? rest.rel ?? 'noopener noreferrer' : rest.rel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
