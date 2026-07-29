import { cn } from "@/helpers"
import { InputHTMLAttributes } from "react"

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

export function FormInput({ hasError, className, ...props }: FormInputProps) {
  return (
    <input
      className={cn(
        'w-full rounded-lg border bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 outline-none transition',
        'focus:ring-2 focus:ring-primary-foreground/40',
        hasError ? 'border-yellow-200' : 'border-primary-foreground/50',
        className,
      )}
      {...props}
    />
  )
}
