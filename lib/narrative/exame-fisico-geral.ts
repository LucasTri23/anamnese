import {
  COLORACAO_PELE_OPTIONS,
  ESTADO_NUTRICIONAL_OPTIONS,
  HIDRATACAO_OPTIONS,
  NIVEL_CONSCIENCIA_OPTIONS,
  ORIENTACAO_OPTIONS,
} from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateExameFisicoGeral(data: AnamnesisData): string {
  const d = data.exameFisicoGeral
  const parts: string[] = []

  const geral: string[] = []
  if (d.estadoGeral) geral.push(`estado geral ${d.estadoGeral}`)
  const nivelLabel = labelFor(NIVEL_CONSCIENCIA_OPTIONS, d.nivelConsciencia)
  if (nivelLabel) geral.push(nivelLabel.toLowerCase())
  const orientacaoLabel = labelFor(ORIENTACAO_OPTIONS, d.orientacao)
  if (orientacaoLabel) geral.push(orientacaoLabel.toLowerCase())
  if (geral.length) parts.push(sentence(`Paciente em ${geral.join(", ")}`)!)

  if (d.facies) parts.push(sentence(`Fácies ${d.facies}`)!)
  if (d.atitude) parts.push(sentence(`Atitude ${d.atitude}`)!)
  if (d.decubito) parts.push(sentence(`Decúbito preferencial: ${d.decubito}`)!)

  const nutricionalLabel = labelFor(ESTADO_NUTRICIONAL_OPTIONS, d.estadoNutricional)
  if (nutricionalLabel) parts.push(sentence(`Estado nutricional: ${nutricionalLabel}`)!)

  const hidratacaoLabel = labelFor(HIDRATACAO_OPTIONS, d.hidratacao)
  if (hidratacaoLabel) parts.push(sentence(`Estado de hidratação: ${hidratacaoLabel.toLowerCase()}`)!)

  const coloracaoLabel = labelFor(COLORACAO_PELE_OPTIONS, d.coloracaoPele)
  if (coloracaoLabel) parts.push(sentence(`Pele e mucosas ${coloracaoLabel.toLowerCase()}`)!)

  if (d.mucosas) parts.push(sentence(`Mucosas: ${d.mucosas}`)!)
  if (d.cianose) parts.push(sentence(`Cianose: ${d.cianose}`)!)
  if (d.icterícia) parts.push(sentence(`Icterícia: ${d.icterícia}`)!)
  if (d.edema) parts.push(sentence(`Edema: ${d.edema}`)!)
  if (d.linfonodos) parts.push(sentence(`Linfonodos: ${d.linfonodos}`)!)

  const sv = d.sinaisVitais
  if (sv) {
    const itens: string[] = []
    if (sv.pa) itens.push(`PA ${sv.pa} mmHg`)
    if (sv.fc) itens.push(`FC ${sv.fc} bpm`)
    if (sv.fr) itens.push(`FR ${sv.fr} irpm`)
    if (sv.temperatura) itens.push(`temperatura ${sv.temperatura} °C`)
    if (sv.saturacao) itens.push(`SatO₂ ${sv.saturacao}%`)
    if (sv.peso) itens.push(`peso ${sv.peso} kg`)
    if (sv.altura) itens.push(`altura ${sv.altura} cm`)
    if (sv.imc) itens.push(`IMC ${sv.imc}`)
    if (sv.dor) itens.push(`dor referida ${sv.dor}/10`)
    if (itens.length) parts.push(sentence(`Sinais vitais: ${itens.join(", ")}`)!)
  }

  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
