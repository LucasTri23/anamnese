import type { Option } from "@/lib/anamnesis-schema/options"

export function labelFor(options: Option[], value?: string | null): string | undefined {
  if (!value) return undefined
  return options.find((option) => option.value === value)?.label
}

export function sentence(text?: string | null): string | undefined {
  if (!text) return undefined
  const trimmed = text.trim()
  if (!trimmed) return undefined
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`
}
