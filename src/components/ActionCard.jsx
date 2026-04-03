import { cn } from '../lib/utils'
import { Plus, Upload, Image, RefreshCcw, PlayCircle } from 'lucide-react'

const iconMap = {
  create: Plus,
  upload: Upload,
  browse: Image,
  convert: RefreshCcw,
  sample: PlayCircle
}

function ActionCard({ icon, title, description, onClick, className }) {
  const IconComponent = iconMap[icon] || iconMap.create

  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 border border-border bg-card text-left group w-full",
        className
      )}
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
          <IconComponent className="w-8 h-8" />
        </div>
        <div>
          <h3 className="font-medium text-foreground text-sm mb-1">{title}</h3>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
    </button>
  )
}

export default ActionCard
