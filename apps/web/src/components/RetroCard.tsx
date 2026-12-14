import type { ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'dark' | 'rounded';

interface RetroCardProps {
  title?: string;
  variant?: RetroCardVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASS: Record<RetroCardVariant, string> = {
  default: '',
  dark: 'is-dark',
  rounded: 'is-rounded',
};

export default function RetroCard({
  title,
  variant = 'default',
  className = '',
  children,
}: RetroCardProps) {
  const classes = [
    'nes-container',
    'cq-card',
    title ? 'with-title' : '',
    VARIANT_CLASS[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {title ? <p className="title">{title}</p> : null}
      {children}
    </div>
  );
}
