import type { AnamnesisData } from "@/lib/types"

import { sentence } from "./utils"

export function generateAntecedentesFisiologicos(data: AnamnesisData): string {
  const d = data.antecedentesFisiologicos
  const parts: string[] = []

  if (d.gestacaoParto) parts.push(sentence(`Gestação e parto: ${d.gestacaoParto}`)!)
  if (d.desenvolvimentoNeuropsicomotor)
    parts.push(sentence(`Desenvolvimento neuropsicomotor: ${d.desenvolvimentoNeuropsicomotor}`)!)
  if (d.vacinacao) parts.push(sentence(`Vacinação: ${d.vacinacao}`)!)
  if (d.sono) parts.push(sentence(`Sono: ${d.sono}`)!)
  if (d.alimentacao) parts.push(sentence(`Alimentação: ${d.alimentacao}`)!)
  if (d.atividadeFisica) parts.push(sentence(`Atividade física: ${d.atividadeFisica}`)!)
  if (d.cicloMenstrual) parts.push(sentence(`Ciclo menstrual: ${d.cicloMenstrual}`)!)
  if (d.gestacoesPartosAbortos) parts.push(sentence(`Histórico obstétrico: ${d.gestacoesPartosAbortos}`)!)
  if (d.historiaSexual) parts.push(sentence(`História sexual: ${d.historiaSexual}`)!)
  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
