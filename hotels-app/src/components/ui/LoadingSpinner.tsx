import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  message?: string
  className?: string
}

export default function LoadingSpinner({
  message = 'Loading hotels...',
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-20 text-slate-500',
        className,
      )}
    >
      <Loader2 className="h-10 w-10 animate-spin text-brand-600" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}
