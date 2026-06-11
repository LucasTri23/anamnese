"use client"

import { Button } from "@/components/ui/button"
import { useFieldValue } from "../form-context"
import { FieldWrapper } from "./field-wrapper"

interface ScaleFieldProps {
  path: string
  label?: string
  min?: number
  max?: number
  description?: string
  className?: string
}

export function ScaleField({
  path,
  label,
  min = 0,
  max = 10,
  description,
  className,
}: ScaleFieldProps) {
  const [value, setValue] = useFieldValue<string>(path)
  const options = Array.from({ length: max - min + 1 }, (_, i) => String(min + i))

  return (
    <FieldWrapper label={label} description={description} className={className}>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <Button
            key={opt}
            type="button"
            size="sm"
            variant={value === opt ? "default" : "outline"}
            onClick={() => setValue(value === opt ? "" : opt)}
            className="min-w-9"
          >
            {opt}
          </Button>
        ))}
      </div>
    </FieldWrapper>
  )
}
