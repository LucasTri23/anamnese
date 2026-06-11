"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { Option } from "@/lib/anamnesis-schema/options"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface RadioGroupFieldProps {
  path: string
  label?: string
  options: Option[]
  required?: boolean
  description?: string
  orientation?: "horizontal" | "vertical"
  className?: string
}

export function RadioGroupField({
  path,
  label,
  options,
  required,
  description,
  orientation = "horizontal",
  className,
}: RadioGroupFieldProps) {
  const [value, setValue] = useFieldValue<string>(path)

  return (
    <FieldWrapper label={label} required={required} description={description} className={className}>
      <RadioGroup
        value={value ?? null}
        onValueChange={(v) => setValue(v as string)}
        className={cn(
          orientation === "horizontal" ? "flex flex-row flex-wrap gap-4" : "flex flex-col gap-2"
        )}
      >
        {options.map((opt) => (
          <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm font-normal">
            <RadioGroupItem value={opt.value} />
            {opt.label}
          </label>
        ))}
      </RadioGroup>
    </FieldWrapper>
  )
}
