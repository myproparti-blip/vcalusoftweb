import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-white transition-all duration-150 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default:
          'bg-blue-600 text-white shadow-inner-sm hover:bg-blue-700 active:bg-blue-800 hover:shadow-card-sm active:shadow-inner-sm',
        outline:
          'border border-slate-200 bg-white hover:bg-slate-50 text-slate-950 hover:border-slate-300 active:bg-slate-100 shadow-card-sm hover:shadow-card-md',
        secondary:
          'bg-slate-100 text-slate-950 hover:bg-slate-200 active:bg-slate-300 shadow-card-sm hover:shadow-card-md',
        ghost:
          'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
        link: 'text-blue-600 underline-offset-4 hover:underline hover:text-blue-700 no-underline',
        destructive:
          'bg-red-600 text-white shadow-inner-sm hover:bg-red-700 active:bg-red-800 hover:shadow-card-sm',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-12 rounded-lg px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
