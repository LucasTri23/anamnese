import type { AnamnesisData } from "@/lib/types"

import { sentence } from "./utils"

export function generateAntecedentesPatologicos(data: AnamnesisData): string {
  const d = data.antecedentesPatologicos
  const parts: string[] = []

  if (d.doencasPrevias) parts.push(sentence(`Doenças prévias: ${d.doencasPrevias}`)!)
  if (d.internacoes) parts.push(sentence(`Internações prévias: ${d.internacoes}`)!)
  if (d.cirurgias) parts.push(sentence(`Cirurgias prévias: ${d.cirurgias}`)!)
  if (d.traumas) parts.push(sentence(`Traumas prévios: ${d.traumas}`)!)
  if (d.alergias) parts.push(sentence(`Alergias: ${d.alergias}`)!)

  if (d.usoContinuoMedicamentos) {
    const medicamentos = (d.medicamentos ?? []).filter((m) => m.nome)
    if (medicamentos.length) {
      const itens = medicamentos.map((m) => {
        let s = m.nome!
        if (m.dose) s += ` ${m.dose}`
        if (m.frequencia) s += `, ${m.frequencia}`
        if (m.tempoUso) s += ` (uso há ${m.tempoUso})`
        if (m.observacoes) s += ` — ${m.observacoes}`
        return s
      })
      parts.push(sentence(`Faz uso contínuo de medicamentos: ${itens.join("; ")}`)!)
    } else {
      parts.push("Faz uso contínuo de medicamentos.")
    }
  }

  if (d.transfusoes) parts.push(sentence(`Transfusões sanguíneas: ${d.transfusoes}`)!)
  if (d.doencasInfectocontagiosas)
    parts.push(sentence(`Doenças infectocontagiosas: ${d.doencasInfectocontagiosas}`)!)
  if (d.doencasCronicas) parts.push(sentence(`Doenças crônicas: ${d.doencasCronicas}`)!)
  if (d.comorbidades) parts.push(sentence(`Comorbidades: ${d.comorbidades}`)!)
  if (d.historicoPsiquiatrico) parts.push(sentence(`Histórico psiquiátrico: ${d.historicoPsiquiatrico}`)!)
  if (d.historicoOncologico) parts.push(sentence(`Histórico oncológico: ${d.historicoOncologico}`)!)
  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
