"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { REFLEX_GRADE_OPTIONS } from "@/lib/anamnesis-schema/exame-neurologico"
import type { ReflexValue } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"

interface ReflexGradeFieldProps {
  path: string
  label: string
  className?: string
}

export function ReflexGradeField({ path, label, className }: ReflexGradeFieldProps) {
  const [value, setValue] = useFieldValue<ReflexValue>(path)

  const update = (side: "direito" | "esquerdo", grade: string) => {
    setValue({ ...(value ?? {}), [side]: grade })
  }

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <Label>{label}</Label>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground">D</span>
          <Select value={value?.direito ?? null} onValueChange={(v) => update("direito", v as string)}>
            <SelectTrigger className="w-20">
              <SelectValue placeholder="–" />
            </SelectTrigger>
            <SelectContent>
              {REFLEX_GRADE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground">E</span>
          <Select value={value?.esquerdo ?? null} onValueChange={(v) => update("esquerdo", v as string)}>
            <SelectTrigger className="w-20">
              <SelectValue placeholder="–" />
            </SelectTrigger>
            <SelectContent>
              {REFLEX_GRADE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
