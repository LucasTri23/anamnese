"use client"

import { Input } from "@/components/ui/input"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface TimeFieldProps {
  path: string
  label?: string
  required?: boolean
  description?: string
  className?: string
}

export function TimeField({ path, label, required, description, className }: TimeFieldProps) {
  const [value, setValue] = useFieldValue<string>(path)

  return (
    <FieldWrapper
      label={label}
      htmlFor={path}
      required={required}
      description={description}
      className={className}
    >
      <Input
        id={path}
        type="time"
        value={value ?? ""}
        onChange={(e) => setValue(e.target.value)}
      />
    </FieldWrapper>
  )
}
