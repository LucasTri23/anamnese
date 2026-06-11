import type { AnamnesisData } from "@/lib/types"

import { sentence } from "./utils"

export function generateConduta(data: AnamnesisData): string {
  const d = data.conduta
  const parts: string[] = []

  if (d.examesSolicitados) parts.push(sentence(`Exames solicitados: ${d.examesSolicitados}`)!)
  if (d.medicacoesPrescritas) parts.push(sentence(`Medicações prescritas: ${d.medicacoesPrescritas}`)!)
  if (d.orientacoes) parts.push(sentence(`Orientações fornecidas: ${d.orientacoes}`)!)
  if (d.encaminhamentos) parts.push(sentence(`Encaminhamentos: ${d.encaminhamentos}`)!)
  if (d.retorno) parts.push(sentence(`Retorno: ${d.retorno}`)!)
  if (d.sinaisAlarme) parts.push(sentence(`Sinais de alarme orientados: ${d.sinaisAlarme}`)!)
  if (d.planoTerapeutico) parts.push(sentence(`Plano terapêutico: ${d.planoTerapeutico}`)!)
  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
