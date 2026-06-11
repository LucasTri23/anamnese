import type { SectionId } from "@/lib/types"

export interface SectionMeta {
  id: SectionId
  title: string
  shortTitle: string
  description: string
}

// Ordem oficial do roteiro de anamnese
export const SECTIONS: SectionMeta[] = [
  {
    id: "identificacao",
    title: "Identificação do paciente",
    shortTitle: "Identificação",
    description: "Dados de identificação, fonte das informações e contexto da avaliação.",
  },
  {
    id: "queixaPrincipal",
    title: "Queixa principal",
    shortTitle: "Queixa principal",
    description: "Motivo da consulta relatado pelo paciente.",
  },
  {
    id: "hda",
    title: "História da Doença Atual",
    shortTitle: "HDA",
    description: "Caracterização detalhada da queixa principal.",
  },
  {
    id: "revisaoSistemas",
    title: "Interrogatório sintomatológico (revisão de sistemas)",
    shortTitle: "Revisão de sistemas",
    description: "Pesquisa sistemática de sintomas por sistema orgânico.",
  },
  {
    id: "antecedentesFisiologicos",
    title: "Antecedentes pessoais fisiológicos",
    shortTitle: "Antecedentes fisiológicos",
    description: "Desenvolvimento, hábitos fisiológicos e história reprodutiva.",
  },
  {
    id: "antecedentesPatologicos",
    title: "Antecedentes pessoais patológicos",
    shortTitle: "Antecedentes patológicos",
    description: "Doenças prévias, cirurgias, alergias e medicações em uso.",
  },
  {
    id: "antecedentesFamiliares",
    title: "Antecedentes familiares",
    shortTitle: "Antecedentes familiares",
    description: "Doenças relevantes em familiares.",
  },
  {
    id: "habitosVida",
    title: "Hábitos de vida",
    shortTitle: "Hábitos de vida",
    description: "Tabagismo, etilismo, atividade física e estilo de vida.",
  },
  {
    id: "condicoesSocioeconomicas",
    title: "Condições socioeconômicas",
    shortTitle: "Condições socioeconômicas",
    description: "Moradia, saneamento, renda e rede de apoio.",
  },
  {
    id: "exameFisicoGeral",
    title: "Exame físico geral",
    shortTitle: "Exame físico geral",
    description: "Estado geral, sinais vitais e antropometria.",
  },
  {
    id: "exameFisicoSegmentar",
    title: "Exame físico segmentar",
    shortTitle: "Exame segmentar",
    description: "Avaliação por segmentos corporais.",
  },
  {
    id: "exameNeurologico",
    title: "Exame neurológico",
    shortTitle: "Exame neurológico",
    description: "Avaliação neurológica completa.",
  },
  {
    id: "hipotesesDiagnosticas",
    title: "Hipóteses diagnósticas",
    shortTitle: "Hipóteses diagnósticas",
    description: "Hipótese principal, diferenciais e justificativa.",
  },
  {
    id: "conduta",
    title: "Conduta",
    shortTitle: "Conduta",
    description: "Plano terapêutico, exames e orientações.",
  },
]
