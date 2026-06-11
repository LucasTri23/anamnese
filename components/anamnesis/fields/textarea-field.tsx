"use client"

import { Textarea } from "@/components/ui/textarea"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface TextAreaFieldProps {
  path: string
  label?: string
  placeholder?: string
  required?: boolean
  description?: string
  rows?: number
  className?: string
}

export function TextAreaField({
  path,
  label,
  placeholder,
  required,
  description,
  rows = 3,
  className,
}: TextAreaFieldProps) {
  const [value, setValue] = useFieldValue<string>(path)

  return (
    <FieldWrapper
      label={label}
      htmlFor={path}
      required={required}
      description={description}
      className={className}
    >
      <Textarea
        id={path}
        value={value ?? ""}
        placeholder={placeholder}
        rows={rows}
        onChange={(e) => setValue(e.target.value)}
      />
    </FieldWrapper>
  )
}
