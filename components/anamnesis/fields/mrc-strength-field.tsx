"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { MRC_OPTIONS, MRC_SEGMENTOS } from "@/lib/anamnesis-schema/exame-neurologico"
import type { MrcStrengthValue } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"

interface MrcStrengthFieldProps {
  path: string
  label?: string
  className?: string
}

export function MrcStrengthField({
  path,
  label = "Força muscular (escala MRC 0-5)",
  className,
}: MrcStrengthFieldProps) {
  const [value, setValue] = useFieldValue<MrcStrengthValue>(path)

  const update = (segmento: keyof MrcStrengthValue, grade: string) => {
    setValue({ ...(value ?? {}), [segmento]: grade })
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && <Label>{label}</Label>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MRC_SEGMENTOS.map((seg) => (
          <div key={seg.id} className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{seg.label}</span>
            <Select value={value?.[seg.id] ?? null} onValueChange={(v) => update(seg.id, v as string)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="–" />
              </SelectTrigger>
              <SelectContent>
                {MRC_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
    </div>
  )
}
