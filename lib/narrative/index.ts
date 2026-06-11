import { SECTIONS } from "@/lib/anamnesis-schema/sections"
import type { AnamnesisData, ProfessionalProfile, SectionId } from "@/lib/types"

import { generateAntecedentesFamiliares } from "./antecedentes-familiares"
import { generateAntecedentesFisiologicos } from "./antecedentes-fisiologicos"
import { generateAntecedentesPatologicos } from "./antecedentes-patologicos"
import { generateConduta } from "./conduta"
import { generateCondicoesSocioeconomicas } from "./condicoes-socioeconomicas"
import { generateExameFisicoGeral } from "./exame-fisico-geral"
import { generateExameFisicoSegmentar } from "./exame-fisico-segmentar"
import { generateExameNeurologico } from "./exame-neurologico"
import { generateHabitosVida } from "./habitos-vida"
import { generateHda } from "./hda"
import { generateHipotesesDiagnosticas } from "./hipoteses-diagnosticas"
import { generateIdentificacao } from "./identificacao"
import { generateQueixaPrincipal } from "./queixa-principal"
import { generateRevisaoSistemas } from "./revisao-sistemas"

const GENERATORS: Record<SectionId, (data: AnamnesisData) => string> = {
  identificacao: generateIdentificacao,
  queixaPrincipal: generateQueixaPrincipal,
  hda: generateHda,
  revisaoSistemas: generateRevisaoSistemas,
  antecedentesFisiologicos: generateAntecedentesFisiologicos,
  antecedentesPatologicos: generateAntecedentesPatologicos,
  antecedentesFamiliares: generateAntecedentesFamiliares,
  habitosVida: generateHabitosVida,
  condicoesSocioeconomicas: generateCondicoesSocioeconomicas,
  exameFisicoGeral: generateExameFisicoGeral,
  exameFisicoSegmentar: generateExameFisicoSegmentar,
  exameNeurologico: generateExameNeurologico,
  hipotesesDiagnosticas: generateHipotesesDiagnosticas,
  conduta: generateConduta,
}

export interface ReportMeta {
  patientName?: string | null
  generatedAt?: Date
}

export function generateFullReport(
  data: AnamnesisData,
  profile?: ProfessionalProfile | null,
  meta?: ReportMeta,
): string {
  const blocks: string[] = []

  const titulo = meta?.patientName?.trim()
    ? `ANAMNESE CLÍNICA — ${meta.patientName.trim()}`
    : "ANAMNESE CLÍNICA"
  const dataGeracao = (meta?.generatedAt ?? new Date()).toLocaleString("pt-BR")
  blocks.push(`${titulo}\nDocumento gerado em ${dataGeracao}.`)

  for (const section of SECTIONS) {
    const texto = GENERATORS[section.id](data).trim()
    if (!texto) continue
    blocks.push(`${section.title.toUpperCase()}\n${texto}`)
  }

  const rodape: string[] = [
    "Este documento foi gerado a partir de informações estruturadas registradas pelo profissional " +
      "responsável e tem caráter de apoio à documentação clínica, não substituindo o julgamento e a " +
      "responsabilidade profissional.",
  ]

  if (profile?.full_name) {
    let assinatura = profile.full_name
    if (profile.professional_registration) assinatura += ` — ${profile.professional_registration}`
    if (profile.specialty) assinatura += `\n${profile.specialty}`
    if (profile.institution) assinatura += `\n${profile.institution}`
    if (profile.signature_text) assinatura += `\n${profile.signature_text}`
    rodape.push(assinatura)
  }

  blocks.push(rodape.join("\n\n"))

  return blocks.join("\n\n")
}
