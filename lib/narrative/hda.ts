import { MODO_INICIO_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateHda(data: AnamnesisData): string {
  const d = data.hda
  const parts: string[] = []

  const inicio: string[] = []
  if (d.inicioSintomas) inicio.push(`com início ${d.inicioSintomas}`)
  const modoLabel = labelFor(MODO_INICIO_OPTIONS, d.modoInicio)
  if (modoLabel) inicio.push(`de modo ${modoLabel.toLowerCase()}`)
  if (inicio.length) parts.push(sentence(`O quadro iniciou-se ${inicio.join(", ")}`)!)

  const caracterizacao: string[] = []
  if (d.localizacao) caracterizacao.push(`localizado em ${d.localizacao}`)
  if (d.irradiacao) caracterizacao.push(`com irradiação para ${d.irradiacao}`)
  if (d.caracteristica) caracterizacao.push(`de caráter ${d.caracteristica}`)
  if (d.intensidade) caracterizacao.push(`intensidade ${d.intensidade}`)
  if (d.frequencia) caracterizacao.push(`frequência ${d.frequencia}`)
  if (d.duracao) caracterizacao.push(`duração de cada episódio ${d.duracao}`)
  if (caracterizacao.length) parts.push(sentence(`O sintoma é descrito como ${caracterizacao.join(", ")}`)!)

  if (d.fatoresMelhora) parts.push(sentence(`Refere melhora com ${d.fatoresMelhora}`)!)
  if (d.fatoresPiora) parts.push(sentence(`Refere piora com ${d.fatoresPiora}`)!)
  if (d.sintomasAssociados) parts.push(sentence(`Associa o quadro a ${d.sintomasAssociados}`)!)
  if (d.evolucao) parts.push(sentence(`Evolução: ${d.evolucao}`)!)
  if (d.tratamentosRealizados) parts.push(sentence(`Tratamentos já realizados: ${d.tratamentosRealizados}`)!)
  if (d.medicamentosUtilizados) parts.push(sentence(`Medicamentos utilizados: ${d.medicamentosUtilizados}`)!)
  if (d.respostaTratamento) parts.push(sentence(`Resposta ao tratamento: ${d.respostaTratamento}`)!)
  if (d.episodiosPrevios) parts.push(sentence(`Episódios prévios semelhantes: ${d.episodiosPrevios}`)!)
  if (d.impactoFuncional) parts.push(sentence(`Impacto funcional: ${d.impactoFuncional}`)!)
  if (d.narrativaLivre) parts.push(sentence(d.narrativaLivre)!)

  return parts.join(" ")
}
