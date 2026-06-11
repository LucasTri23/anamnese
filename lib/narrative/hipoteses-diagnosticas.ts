import { GRAU_SUSPEICAO_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateHipotesesDiagnosticas(data: AnamnesisData): string {
  const d = data.hipotesesDiagnosticas
  const parts: string[] = []

  if (d.hipotesePrincipal) parts.push(sentence(`Hipótese diagnóstica principal: ${d.hipotesePrincipal}`)!)
  if (d.hipotesesDiferenciais)
    parts.push(sentence(`Hipóteses diagnósticas diferenciais: ${d.hipotesesDiferenciais}`)!)
  if (d.justificativaClinica) parts.push(sentence(`Justificativa clínica: ${d.justificativaClinica}`)!)
  if (d.cid) parts.push(sentence(`CID: ${d.cid}`)!)

  const grauLabel = labelFor(GRAU_SUSPEICAO_OPTIONS, d.grauSuspeicao)
  if (grauLabel) parts.push(sentence(`Grau de suspeição diagnóstica: ${grauLabel.toLowerCase()}`)!)

  return parts.join(" ")
}
