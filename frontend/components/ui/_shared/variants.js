import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold tracking-wide transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover hover:shadow-glow active:scale-[0.98]',
        secondary:
          'bg-secondary text-secondary-foreground border border-border-subtle hover:bg-muted active:scale-[0.98]',
        ghost: 'bg-transparent text-foreground hover:bg-muted/80 active:scale-[0.98]',
        destructive:
          'bg-destructive text-destructive-foreground hover:opacity-90 shadow-sm active:scale-[0.98]',
        outline:
          'border border-border bg-transparent hover:bg-muted/60 hover:border-border-strong active:scale-[0.98]',
        glass:
          'glass-card text-foreground shadow-glass hover:shadow-card-hover active:scale-[0.98]',
        glow:
          'bg-primary text-primary-foreground shadow-glow hover:shadow-glow-lg hover:bg-primary-hover active:scale-[0.98]',
        link: 'text-primary underline-offset-4 hover:underline p-0 h-auto font-medium',
      },
      size: {
        sm: 'h-8 px-3.5 text-xs gap-1.5',
        md: 'h-10 px-5 text-sm gap-2',
        lg: 'h-12 px-7 text-base gap-2.5',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export const cardVariants = cva('rounded-xl text-card-foreground transition-all duration-normal', {
  variants: {
    variant: {
      default: 'border border-border-subtle bg-card shadow-sm',
      glass: 'glass-card shadow-glass',
      elevated: 'border border-border-subtle bg-card shadow-md',
      luxury: 'border border-glass-border-strong bg-card shadow-luxury',
      ghost: 'border-transparent bg-transparent shadow-none',
      gradient: 'border border-glass-border-strong bg-gradient-to-br from-card to-muted/30 shadow-glass',
    },
    hover: {
      none: '',
      lift: 'card-hover-lift',
      glow: 'card-hover-lift hover:shadow-glow',
    },
  },
  defaultVariants: {
    variant: 'default',
    hover: 'none',
  },
});

export const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide',
  {
    variants: {
      variant: {
        default: 'bg-secondary text-secondary-foreground',
        primary: 'bg-primary/10 text-primary border border-primary/15',
        success: 'bg-success/10 text-success border border-success/15',
        warning: 'bg-warning/10 text-warning border border-warning/15',
        destructive: 'bg-destructive/10 text-destructive border border-destructive/15',
        outline: 'border border-border bg-transparent text-foreground',
        glass: 'glass-card text-foreground border-glass-border',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export const alertVariants = cva('relative w-full rounded-xl border p-4 text-sm', {
  variants: {
    variant: {
      default: 'border-border-subtle bg-card text-foreground shadow-sm',
      info: 'border-info/30 bg-info-muted text-foreground',
      success: 'border-success/30 bg-success-muted text-foreground',
      warning: 'border-warning/30 bg-warning-muted text-foreground',
      destructive: 'border-error/30 bg-error-muted text-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const inputBaseClasses =
  'flex w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm placeholder:text-muted-foreground transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:border-primary/30 disabled:cursor-not-allowed disabled:opacity-50';

export const labelBaseClasses = 'block text-sm font-medium text-foreground tracking-normal';

export const tableHeadClasses =
  'h-11 px-4 text-left align-middle text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted/30';

export const tableRowClasses =
  'border-b border-border-subtle transition-colors hover:bg-primary/[0.04] data-[state=selected]:bg-primary/[0.06] [&[data-clickable=true]]:cursor-pointer';
