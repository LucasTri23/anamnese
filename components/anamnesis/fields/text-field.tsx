"use client"

import { Input } from "@/components/ui/input"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface TextFieldProps {
  path: string
  label?: string
  placeholder?: string
  required?: boolean
  description?: string
  type?: string
  className?: string
}

export function TextField({
  path,
  label,
  placeholder,
  required,
  description,
  type = "text",
  className,
}: TextFieldProps) {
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
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
      />
    </FieldWrapper>
  )
}
