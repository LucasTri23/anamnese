import {
  ESCOLARIDADE_OPTIONS,
  ESTADO_CIVIL_OPTIONS,
  FONTE_INFORMACOES_OPTIONS,
  GRAU_CONFIABILIDADE_OPTIONS,
  IDENTIDADE_GENERO_OPTIONS,
  SEXO_OPTIONS,
} from "@/lib/anamnesis-schema/options"
import type { AnamnesisData } from "@/lib/types"

import { labelFor, sentence } from "./utils"

export function generateIdentificacao(data: AnamnesisData): string {
  const d = data.identificacao
  const parts: string[] = []

  const dados: string[] = []
  if (d.idade) dados.push(`${d.idade} anos`)

  const sexoLabel = labelFor(SEXO_OPTIONS, d.sexo)
  if (sexoLabel) dados.push(`sexo ${sexoLabel.toLowerCase()}`)

  const identidadeLabel = labelFor(IDENTIDADE_GENERO_OPTIONS, d.identidadeGenero)
  if (identidadeLabel && d.identidadeGenero !== "cisgenero") {
    dados.push(`identidade de gênero ${identidadeLabel.toLowerCase()}`)
  }

  const estadoCivilLabel = labelFor(ESTADO_CIVIL_OPTIONS, d.estadoCivil)
  if (estadoCivilLabel) dados.push(estadoCivilLabel.toLowerCase())

  if (d.profissao) dados.push(d.profissao)

  const escolaridadeLabel = labelFor(ESCOLARIDADE_OPTIONS, d.escolaridade)
  if (escolaridadeLabel) dados.push(escolaridadeLabel.toLowerCase())

  if (d.naturalidade) dados.push(`natural de ${d.naturalidade}`)
  if (d.procedencia) dados.push(`procedente de ${d.procedencia}`)
  if (d.religiao) dados.push(`religião ${d.religiao}`)

  let primeira = d.nomeCompleto ? `Paciente ${d.nomeCompleto}` : "Paciente"
  if (dados.length) primeira += `, ${dados.join(", ")}`
  primeira += "."
  parts.push(primeira)

  if (d.dataNascimento) parts.push(sentence(`Data de nascimento: ${d.dataNascimento}`)!)

  const consulta: string[] = []
  if (d.dataAvaliacao) consulta.push(`em ${d.dataAvaliacao}`)
  if (d.horarioAvaliacao) consulta.push(`às ${d.horarioAvaliacao}`)
  if (d.localAvaliacao) consulta.push(`em ${d.localAvaliacao}`)
  if (consulta.length) parts.push(sentence(`Avaliação realizada ${consulta.join(", ")}`)!)

  if (d.acompanhante) {
    let s = `Paciente acompanhado(a) por ${d.acompanhante}`
    if (d.grauParentescoAcompanhante) s += ` (${d.grauParentescoAcompanhante})`
    parts.push(sentence(s)!)
  }

  const fonteLabel =
    d.fonteInformacoes === "outro"
      ? d.fonteInformacoesOutro
      : labelFor(FONTE_INFORMACOES_OPTIONS, d.fonteInformacoes)
  const confiabilidadeLabel = labelFor(GRAU_CONFIABILIDADE_OPTIONS, d.grauConfiabilidade)

  const infoParts: string[] = []
  if (fonteLabel) infoParts.push(`fornecidas por ${fonteLabel.toLowerCase()}`)
  if (confiabilidadeLabel) infoParts.push(`consideradas ${confiabilidadeLabel.toLowerCase()}`)
  if (infoParts.length) parts.push(sentence(`Informações ${infoParts.join(", ")}`)!)

  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
