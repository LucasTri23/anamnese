"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Option } from "@/lib/anamnesis-schema/options"
import type { ExamItemValue, SensoryItemValue } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"

interface ExamItemFieldProps {
  path: string
  label: string
  statusOptions: Option[]
  withTopografia?: boolean
  className?: string
}

export function ExamItemField({
  path,
  label,
  statusOptions,
  withTopografia,
  className,
}: ExamItemFieldProps) {
  const [item, setItem] = useFieldValue<ExamItemValue & SensoryItemValue>(path)

  const update = (patch: Partial<ExamItemValue & SensoryItemValue>) => {
    setItem({ ...(item ?? {}), ...patch })
  }

  return (
    <div className={cn("flex flex-col gap-2 rounded-lg border border-border p-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label>{label}</Label>
        <div className="flex flex-wrap gap-2">
          <Select value={item?.status ?? null} onValueChange={(v) => update({ status: v as string })}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {withTopografia && (
            <Input
              placeholder="Topografia"
              value={item?.topografia ?? ""}
              onChange={(e) => update({ topografia: e.target.value })}
              className="w-40"
            />
          )}
        </div>
      </div>
      <Textarea
        placeholder="Descrição / observações"
        value={item?.descricao ?? ""}
        onChange={(e) => update({ descricao: e.target.value })}
        rows={2}
      />
    </div>
  )
}
