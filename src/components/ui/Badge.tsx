import type { ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'danger' | 'gray' | 'orange';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300',
  gold:    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  danger:  'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  gray:    'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
  orange:  'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  size?: 'sm' | 'md';
}

export default function Badge({ children, variant = 'gray', size = 'sm' }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded-full
        ${size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'}
        ${VARIANTS[variant]}`}
    >
      {children}
    </span>
  );
}
