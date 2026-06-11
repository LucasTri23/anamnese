import type { ComponentType } from "react"

import type { SectionId } from "@/lib/types"
import { AntecedentesFamiliaresSection } from "./antecedentes-familiares-section"
import { AntecedentesFisiologicosSection } from "./antecedentes-fisiologicos-section"
import { AntecedentesPatologicosSection } from "./antecedentes-patologicos-section"
import { CondicoesSocioeconomicasSection } from "./condicoes-socioeconomicas-section"
import { CondutaSection } from "./conduta-section"
import { ExameFisicoGeralSection } from "./exame-fisico-geral-section"
import { ExameFisicoSegmentarSection } from "./exame-fisico-segmentar-section"
import { ExameNeurologicoSection } from "./exame-neurologico-section"
import { HabitosVidaSection } from "./habitos-vida-section"
import { HdaSection } from "./hda-section"
import { HipotesesDiagnosticasSection } from "./hipoteses-diagnosticas-section"
import { IdentificacaoSection } from "./identificacao-section"
import { QueixaPrincipalSection } from "./queixa-principal-section"
import { RevisaoSistemasSection } from "./revisao-sistemas-section"

export const SECTION_COMPONENTS: Record<SectionId, ComponentType> = {
  identificacao: IdentificacaoSection,
  queixaPrincipal: QueixaPrincipalSection,
  hda: HdaSection,
  revisaoSistemas: RevisaoSistemasSection,
  antecedentesFisiologicos: AntecedentesFisiologicosSection,
  antecedentesPatologicos: AntecedentesPatologicosSection,
  antecedentesFamiliares: AntecedentesFamiliaresSection,
  habitosVida: HabitosVidaSection,
  condicoesSocioeconomicas: CondicoesSocioeconomicasSection,
  exameFisicoGeral: ExameFisicoGeralSection,
  exameFisicoSegmentar: ExameFisicoSegmentarSection,
  exameNeurologico: ExameNeurologicoSection,
  hipotesesDiagnosticas: HipotesesDiagnosticasSection,
  conduta: CondutaSection,
}

export * from "./antecedentes-familiares-section"
export * from "./antecedentes-fisiologicos-section"
export * from "./antecedentes-patologicos-section"
export * from "./condicoes-socioeconomicas-section"
export * from "./conduta-section"
export * from "./exame-fisico-geral-section"
export * from "./exame-fisico-segmentar-section"
export * from "./exame-neurologico-section"
export * from "./habitos-vida-section"
export * from "./hda-section"
export * from "./hipoteses-diagnosticas-section"
export * from "./identificacao-section"
export * from "./queixa-principal-section"
export * from "./revisao-sistemas-section"
