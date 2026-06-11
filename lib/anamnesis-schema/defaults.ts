import type { AnamnesisData } from "@/lib/types"
import { SISTEMAS } from "./revisao-sistemas"
import { SEGMENTOS } from "./exame-segmentar"
import {
  ESTADO_MENTAL_ITENS,
  NERVOS_CRANIANOS,
  COORDENACAO_ITENS,
  REFLEXOS_OSTEOTENDINOSOS,
  REFLEXOS_SUPERFICIAIS_PATOLOGICOS,
  SENSIBILIDADE_ITENS,
  SINAIS_MENINGEOS_RADICULARES,
  EQUILIBRIO_MARCHA_ITENS,
} from "./exame-neurologico"

function emptyRecord(ids: { id: string }[]): Record<string, Record<string, never>> {
  return Object.fromEntries(ids.map((item) => [item.id, {}]))
}

export function createEmptyAnamnesisData(): AnamnesisData {
  return {
    identificacao: {},
    queixaPrincipal: {},
    hda: {},
    revisaoSistemas: {
      sistemas: Object.fromEntries(SISTEMAS.map((s) => [s.id, { sintomas: {} }])),
    },
    antecedentesFisiologicos: {},
    antecedentesPatologicos: { medicamentos: [] },
    antecedentesFamiliares: { historico: [] },
    habitosVida: {},
    condicoesSocioeconomicas: {},
    exameFisicoGeral: { sinaisVitais: {} },
    exameFisicoSegmentar: {
      segmentos: emptyRecord(SEGMENTOS),
    },
    exameNeurologico: {
      estadoMental: emptyRecord(ESTADO_MENTAL_ITENS),
      nervosCranianos: emptyRecord(NERVOS_CRANIANOS),
      motricidade: {},
      coordenacao: emptyRecord(COORDENACAO_ITENS),
      reflexosOsteotendinosos: emptyRecord(REFLEXOS_OSTEOTENDINOSOS),
      reflexosSuperficiaisPatologicos: emptyRecord(REFLEXOS_SUPERFICIAIS_PATOLOGICOS),
      sensibilidade: emptyRecord(SENSIBILIDADE_ITENS),
      sinaisMeningeosRadiculares: emptyRecord(SINAIS_MENINGEOS_RADICULARES),
      equilibrioMarcha: emptyRecord(EQUILIBRIO_MARCHA_ITENS),
    },
    hipotesesDiagnosticas: {},
    conduta: {},
  }
}

export function mergeWithDefaults(data: Partial<AnamnesisData> | null | undefined): AnamnesisData {
  const defaults = createEmptyAnamnesisData()
  if (!data) return defaults

  return {
    identificacao: { ...defaults.identificacao, ...data.identificacao },
    queixaPrincipal: { ...defaults.queixaPrincipal, ...data.queixaPrincipal },
    hda: { ...defaults.hda, ...data.hda },
    revisaoSistemas: {
      sistemas: {
        ...defaults.revisaoSistemas.sistemas,
        ...data.revisaoSistemas?.sistemas,
      },
    },
    antecedentesFisiologicos: { ...defaults.antecedentesFisiologicos, ...data.antecedentesFisiologicos },
    antecedentesPatologicos: {
      ...defaults.antecedentesPatologicos,
      ...data.antecedentesPatologicos,
      medicamentos: data.antecedentesPatologicos?.medicamentos ?? [],
    },
    antecedentesFamiliares: {
      ...defaults.antecedentesFamiliares,
      ...data.antecedentesFamiliares,
      historico: data.antecedentesFamiliares?.historico ?? [],
    },
    habitosVida: { ...defaults.habitosVida, ...data.habitosVida },
    condicoesSocioeconomicas: { ...defaults.condicoesSocioeconomicas, ...data.condicoesSocioeconomicas },
    exameFisicoGeral: {
      ...defaults.exameFisicoGeral,
      ...data.exameFisicoGeral,
      sinaisVitais: { ...defaults.exameFisicoGeral.sinaisVitais, ...data.exameFisicoGeral?.sinaisVitais },
    },
    exameFisicoSegmentar: {
      ...defaults.exameFisicoSegmentar,
      ...data.exameFisicoSegmentar,
      segmentos: { ...defaults.exameFisicoSegmentar.segmentos, ...data.exameFisicoSegmentar?.segmentos },
    },
    exameNeurologico: {
      ...defaults.exameNeurologico,
      ...data.exameNeurologico,
      estadoMental: { ...defaults.exameNeurologico.estadoMental, ...data.exameNeurologico?.estadoMental },
      nervosCranianos: { ...defaults.exameNeurologico.nervosCranianos, ...data.exameNeurologico?.nervosCranianos },
      motricidade: { ...defaults.exameNeurologico.motricidade, ...data.exameNeurologico?.motricidade },
      coordenacao: { ...defaults.exameNeurologico.coordenacao, ...data.exameNeurologico?.coordenacao },
      reflexosOsteotendinosos: {
        ...defaults.exameNeurologico.reflexosOsteotendinosos,
        ...data.exameNeurologico?.reflexosOsteotendinosos,
      },
      reflexosSuperficiaisPatologicos: {
        ...defaults.exameNeurologico.reflexosSuperficiaisPatologicos,
        ...data.exameNeurologico?.reflexosSuperficiaisPatologicos,
      },
      sensibilidade: { ...defaults.exameNeurologico.sensibilidade, ...data.exameNeurologico?.sensibilidade },
      sinaisMeningeosRadiculares: {
        ...defaults.exameNeurologico.sinaisMeningeosRadiculares,
        ...data.exameNeurologico?.sinaisMeningeosRadiculares,
      },
      equilibrioMarcha: { ...defaults.exameNeurologico.equilibrioMarcha, ...data.exameNeurologico?.equilibrioMarcha },
    },
    hipotesesDiagnosticas: { ...defaults.hipotesesDiagnosticas, ...data.hipotesesDiagnosticas },
    conduta: { ...defaults.conduta, ...data.conduta },
  }
}
