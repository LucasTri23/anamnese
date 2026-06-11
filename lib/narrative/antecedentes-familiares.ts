import { FAMILY_CONDITION_OPTIONS, PARENTESCO_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateAntecedentesFamiliares(data: AnamnesisData): string {
  const d = data.antecedentesFamiliares
  const parts: string[] = []

  const historico = (d.historico ?? []).filter((h) => h.condicao)
  if (historico.length) {
    const itens = historico.map((h) => {
      const condicao = labelFor(FAMILY_CONDITION_OPTIONS, h.condicao) ?? h.condicao
      const parentesco = labelFor(PARENTESCO_OPTIONS, h.parentesco) ?? h.parentesco

      let s = condicao!
      const detalhes: string[] = []
      if (parentesco) detalhes.push(parentesco)
      if (h.idadeDiagnostico) detalhes.push(`diagnóstico aos ${h.idadeDiagnostico}`)
      if (detalhes.length) s += ` (${detalhes.join(", ")})`
      if (h.situacaoAtual) s += ` — ${h.situacaoAtual}`
      if (h.observacoes) s += `. ${h.observacoes}`
      return s
    })
    parts.push(sentence(`Antecedentes familiares relevantes: ${itens.join("; ")}`)!)
  }

  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
