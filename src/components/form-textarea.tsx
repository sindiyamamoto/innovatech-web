import { cn } from "@/helpers"
import { TextareaHTMLAttributes } from "react"

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
}

export function FormTextarea({ hasError, className, ...props }: FormTextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full rounded-lg border bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 outline-none transition resize-none',
        'focus:ring-2 focus:ring-primary-foreground/40',
        hasError ? 'border-yellow-200' : 'border-primary-foreground/50',
        className,
      )}
      {...props}
    />
  )
}
