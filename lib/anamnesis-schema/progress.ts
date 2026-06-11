import type { AnamnesisData, SectionId } from "@/lib/types"
import { SECTIONS } from "./sections"

function hasContent(value: unknown): boolean {
  if (value == null) return false
  if (typeof value === "string") return value.trim() !== ""
  if (typeof value === "boolean") return value === true
  if (typeof value === "number") return true
  if (Array.isArray(value)) return value.some(hasContent)
  if (typeof value === "object") return Object.values(value).some(hasContent)
  return false
}

export function isSectionFilled(data: AnamnesisData, sectionId: SectionId): boolean {
  return hasContent(data[sectionId])
}

export function calculateProgress(data: AnamnesisData): number {
  const filled = SECTIONS.filter((section) => isSectionFilled(data, section.id)).length
  return Math.round((filled / SECTIONS.length) * 100)
}
