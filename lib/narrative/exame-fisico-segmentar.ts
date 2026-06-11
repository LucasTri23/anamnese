import { SEGMENTOS } from "@/lib/anamnesis-schema/exame-segmentar"
import { EXAM_STATUS_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateExameFisicoSegmentar(data: AnamnesisData): string {
  const d = data.exameFisicoSegmentar
  const segmentos = d?.segmentos ?? {}
  const lines: string[] = []

  for (const segmento of SEGMENTOS) {
    const item = segmentos[segmento.id]
    if (!item?.status) continue
    if (item.status === "nao_avaliado" && !item.descricao) continue

    const statusLabel = labelFor(EXAM_STATUS_OPTIONS, item.status) ?? item.status
    let line = `${segmento.label}: ${statusLabel?.toLowerCase()}`
    if (item.descricao) line += ` — ${item.descricao}`
    lines.push(sentence(line)!)
  }

  if (d?.observacoes) lines.push(sentence(d.observacoes)!)

  return lines.join("\n")
}
