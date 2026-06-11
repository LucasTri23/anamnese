import { SISTEMAS } from "@/lib/anamnesis-schema/revisao-sistemas"
import type { AnamnesisData } from "@/lib/types"

import { sentence } from "./utils"

export function generateRevisaoSistemas(data: AnamnesisData): string {
  const sistemas = data.revisaoSistemas?.sistemas ?? {}
  const lines: string[] = []

  for (const sistema of SISTEMAS) {
    const review = sistemas[sistema.id]
    if (!review) continue

    if (review.negaSintomas) {
      lines.push(`${sistema.label}: paciente nega sintomas relacionados a este sistema.`)
      continue
    }

    const presentes = sistema.symptoms.filter((s) => review.sintomas?.[s.id]?.status === "presente")
    const ausentes = sistema.symptoms.filter((s) => review.sintomas?.[s.id]?.status === "ausente")

    if (presentes.length === 0 && ausentes.length === 0 && !review.observacoes) continue

    const segmentos: string[] = []
    if (presentes.length) {
      segmentos.push(
        `relata ${presentes
          .map((s) => {
            const obs = review.sintomas?.[s.id]?.observacao
            return obs ? `${s.label.toLowerCase()} (${obs})` : s.label.toLowerCase()
          })
          .join(", ")}`,
      )
    }
    if (ausentes.length) {
      segmentos.push(`nega ${ausentes.map((s) => s.label.toLowerCase()).join(", ")}`)
    }

    let line = `${sistema.label}: `
    line += segmentos.join("; ")
    if (review.observacoes) line += `${segmentos.length ? ". " : ""}${review.observacoes}`
    lines.push(sentence(line)!)
  }

  return lines.join("\n")
}
