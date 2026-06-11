import {
  ATIVIDADE_FISICA_OPTIONS,
  ETILISMO_OPTIONS,
  SIM_NAO_OPTIONS,
  TABAGISMO_OPTIONS,
} from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateHabitosVida(data: AnamnesisData): string {
  const d = data.habitosVida
  const parts: string[] = []

  const tabagismoLabel = labelFor(TABAGISMO_OPTIONS, d.tabagismoStatus)
  if (tabagismoLabel) {
    let s = tabagismoLabel
    if (d.cargaTabagica) s += `, carga tabágica de ${d.cargaTabagica}`
    parts.push(sentence(`Tabagismo: ${s}`)!)
  }

  const etilismoLabel = labelFor(ETILISMO_OPTIONS, d.etilismo)
  if (etilismoLabel) parts.push(sentence(`Etilismo: ${etilismoLabel}`)!)

  const drogasLabel = labelFor(SIM_NAO_OPTIONS, d.drogasIlicitas)
  if (drogasLabel) {
    let s = drogasLabel
    if (d.drogasIlicitas === "sim") {
      const detalhes: string[] = []
      if (d.drogasTipo) detalhes.push(d.drogasTipo)
      if (d.drogasFrequencia) detalhes.push(d.drogasFrequencia)
      if (detalhes.length) s += ` (${detalhes.join(", ")})`
    }
    parts.push(sentence(`Uso de drogas ilícitas: ${s}`)!)
  }

  const atividadeLabel = labelFor(ATIVIDADE_FISICA_OPTIONS, d.atividadeFisica)
  if (atividadeLabel) parts.push(sentence(`Atividade física: ${atividadeLabel}`)!)

  if (d.alimentacao) parts.push(sentence(`Alimentação: ${d.alimentacao}`)!)
  if (d.sono) parts.push(sentence(`Sono: ${d.sono}`)!)
  if (d.trabalho) parts.push(sentence(`Trabalho: ${d.trabalho}`)!)
  if (d.exposicaoOcupacional) parts.push(sentence(`Exposição ocupacional: ${d.exposicaoOcupacional}`)!)
  if (d.lazer) parts.push(sentence(`Lazer: ${d.lazer}`)!)
  if (d.redeApoio) parts.push(sentence(`Rede de apoio: ${d.redeApoio}`)!)
  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
