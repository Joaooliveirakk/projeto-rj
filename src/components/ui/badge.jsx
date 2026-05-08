import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1 text-[0.65rem] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-[color,box-shadow,border-color,background-color] overflow-hidden [&_svg]:pointer-events-none [&_svg:not([class*=size-])]:size-3.5',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-white',
        outline: 'bg-background text-foreground',
        ghost: 'border-transparent bg-transparent text-foreground',
        link: 'border-transparent bg-transparent p-0 text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({ className, variant, ...props }) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
