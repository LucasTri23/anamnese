"use client"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"

interface BooleanToggleFieldProps {
  path: string
  label: string
  description?: string
  className?: string
}

export function BooleanToggleField({ path, label, description, className }: BooleanToggleFieldProps) {
  const [value, setValue] = useFieldValue<boolean>(path)

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2.5",
        className
      )}
    >
      <div className="flex flex-col gap-0.5">
        <Label htmlFor={path}>{label}</Label>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <Switch id={path} checked={!!value} onCheckedChange={(checked) => setValue(checked)} />
    </div>
  )
}
