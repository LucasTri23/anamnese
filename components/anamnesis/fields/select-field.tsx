"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Option } from "@/lib/anamnesis-schema/options"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface SelectFieldProps {
  path: string
  label?: string
  options: Option[]
  placeholder?: string
  required?: boolean
  description?: string
  className?: string
}

export function SelectField({
  path,
  label,
  options,
  placeholder = "Selecione...",
  required,
  description,
  className,
}: SelectFieldProps) {
  const [value, setValue] = useFieldValue<string>(path)

  return (
    <FieldWrapper
      label={label}
      htmlFor={path}
      required={required}
      description={description}
      className={className}
    >
      <Select value={value ?? null} onValueChange={(v) => setValue(v as string)}>
        <SelectTrigger id={path} className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldWrapper>
  )
}
