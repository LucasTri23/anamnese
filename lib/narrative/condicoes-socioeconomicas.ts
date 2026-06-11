import { ESCOLARIDADE_OPTIONS, SIM_NAO_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateCondicoesSocioeconomicas(data: AnamnesisData): string {
  const d = data.condicoesSocioeconomicas
  const parts: string[] = []

  if (d.moradia) parts.push(sentence(`Reside em ${d.moradia}`)!)
  if (d.numeroMoradores) parts.push(sentence(`Número de moradores no domicílio: ${d.numeroMoradores}`)!)
  if (d.saneamentoBasico) parts.push(sentence(`Saneamento básico: ${d.saneamentoBasico}`)!)

  const aguaLabel = labelFor(SIM_NAO_OPTIONS, d.aguaTratada)
  if (aguaLabel) parts.push(sentence(`Água tratada: ${aguaLabel}`)!)

  if (d.rendaFamiliar) parts.push(sentence(`Renda familiar: ${d.rendaFamiliar}`)!)

  const escolaridadeLabel = labelFor(ESCOLARIDADE_OPTIONS, d.escolaridade)
  if (escolaridadeLabel) parts.push(sentence(`Escolaridade: ${escolaridadeLabel}`)!)

  if (d.ocupacao) parts.push(sentence(`Ocupação: ${d.ocupacao}`)!)
  if (d.acessoServicosSaude) parts.push(sentence(`Acesso a serviços de saúde: ${d.acessoServicosSaude}`)!)
  if (d.transporte) parts.push(sentence(`Transporte: ${d.transporte}`)!)
  if (d.situacaoFamiliar) parts.push(sentence(`Situação familiar: ${d.situacaoFamiliar}`)!)
  if (d.cuidador) parts.push(sentence(`Cuidador responsável: ${d.cuidador}`)!)
  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
