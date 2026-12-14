import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type RetroButtonVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type RetroButtonSize = 'sm' | 'md';

interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  size?: RetroButtonSize;
  children: ReactNode;
}

const VARIANT_CLASS: Record<RetroButtonVariant, string> = {
  default: '',
  primary: 'is-primary',
  success: 'is-success',
  warning: 'is-warning',
  error: 'is-error',
};

export default function RetroButton({
  variant = 'default',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}: RetroButtonProps) {
  const classes = [
    'nes-btn',
    'cq-btn',
    size === 'sm' ? 'cq-btn--sm' : '',
    VARIANT_CLASS[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
