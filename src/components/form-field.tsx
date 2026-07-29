import { cn } from "@/helpers"

interface FormFieldProps {
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}

export function FormField({ label, error, children, className }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label className="font-semibold text-primary-foreground">{label}</label>
      {children}
      {error && (
        <span role="alert" className="text-sm text-yellow-200">
          {error}
        </span>
      )}
    </div>
  )
}