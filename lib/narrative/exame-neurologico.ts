import {
  COORDENACAO_ITENS,
  EQUILIBRIO_MARCHA_ITENS,
  ESTADO_MENTAL_ITENS,
  MOTRICIDADE_ITENS_SIMPLES,
  MRC_SEGMENTOS,
  NERVOS_CRANIANOS,
  REFLEXOS_OSTEOTENDINOSOS,
  REFLEXOS_SUPERFICIAIS_PATOLOGICOS,
  SENSIBILIDADE_ITENS,
  SINAIS_MENINGEOS_RADICULARES,
} from "@/lib/anamnesis-schema/exame-neurologico"
import { EXAM_STATUS_OPTIONS, PRESENTE_AUSENTE_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { AnamnesisData, ExamItemValue, ReflexValue, SensoryItemValue } from "@/lib/types"

import { labelFor, sentence } from "./utils"

const STATUS_OPTIONS = [...EXAM_STATUS_OPTIONS, ...PRESENTE_AUSENTE_OPTIONS]

function formatExamItem(
  label: string,
  item?: ExamItemValue | SensoryItemValue,
  withTopografia = false,
): string | null {
  if (!item?.status) return null
  if (item.status === "nao_avaliado" && !item.descricao) return null

  const statusLabel = labelFor(STATUS_OPTIONS, item.status) ?? item.status
  let s = `${label} ${statusLabel.toLowerCase()}`
  if (withTopografia && "topografia" in item && item.topografia) s += ` em ${item.topografia}`
  if (item.descricao) s += ` (${item.descricao})`
  return s
}

function formatReflex(label: string, value?: ReflexValue): string | null {
  const direito = value?.direito && value.direito !== "na" ? value.direito : null
  const esquerdo = value?.esquerdo && value.esquerdo !== "na" ? value.esquerdo : null
  if (!direito && !esquerdo) return null

  if (direito && esquerdo && direito === esquerdo) return `${label} ${direito} bilateralmente`

  const lados: string[] = []
  if (direito) lados.push(`${direito} à direita`)
  if (esquerdo) lados.push(`${esquerdo} à esquerda`)
  return `${label} ${lados.join(", ")}`
}

export function generateExameNeurologico(data: AnamnesisData): string {
  const d = data.exameNeurologico
  const lines: string[] = []

  const estadoMental = ESTADO_MENTAL_ITENS.map((item) =>
    formatExamItem(item.label, d?.estadoMental?.[item.id]),
  ).filter((v): v is string => !!v)
  if (estadoMental.length) lines.push(sentence(`Estado mental: ${estadoMental.join("; ")}`)!)

  const nervosCranianos = NERVOS_CRANIANOS.map((item) =>
    formatExamItem(item.label, d?.nervosCranianos?.[item.id]),
  ).filter((v): v is string => !!v)
  if (nervosCranianos.length) lines.push(sentence(`Nervos cranianos: ${nervosCranianos.join("; ")}`)!)

  const motricidade: string[] = []
  const forca = d?.motricidade?.forca
  if (forca) {
    const segmentos = MRC_SEGMENTOS.map((seg) => {
      const score = forca[seg.id]
      return score && score !== "na" ? `${seg.label} grau ${score}/5` : null
    }).filter((v): v is string => !!v)
    if (segmentos.length) motricidade.push(`força muscular — ${segmentos.join(", ")}`)
  }
  for (const item of MOTRICIDADE_ITENS_SIMPLES) {
    const formatted = formatExamItem(
      item.label,
      d?.motricidade?.[item.id as keyof typeof d.motricidade] as ExamItemValue | undefined,
    )
    if (formatted) motricidade.push(formatted)
  }
  if (motricidade.length) lines.push(sentence(`Motricidade: ${motricidade.join("; ")}`)!)

  const coordenacao = COORDENACAO_ITENS.map((item) =>
    formatExamItem(item.label, d?.coordenacao?.[item.id]),
  ).filter((v): v is string => !!v)
  if (coordenacao.length) lines.push(sentence(`Coordenação: ${coordenacao.join("; ")}`)!)

  const rot = REFLEXOS_OSTEOTENDINOSOS.map((item) =>
    formatReflex(item.label, d?.reflexosOsteotendinosos?.[item.id]),
  ).filter((v): v is string => !!v)
  if (rot.length) lines.push(sentence(`Reflexos osteotendinosos: ${rot.join("; ")}`)!)

  const reflexosSuperficiais = REFLEXOS_SUPERFICIAIS_PATOLOGICOS.map((item) =>
    formatExamItem(item.label, d?.reflexosSuperficiaisPatologicos?.[item.id]),
  ).filter((v): v is string => !!v)
  if (reflexosSuperficiais.length)
    lines.push(sentence(`Reflexos superficiais e patológicos: ${reflexosSuperficiais.join("; ")}`)!)

  const sensibilidade = SENSIBILIDADE_ITENS.map((item) =>
    formatExamItem(item.label, d?.sensibilidade?.[item.id], true),
  ).filter((v): v is string => !!v)
  if (sensibilidade.length) lines.push(sentence(`Sensibilidade: ${sensibilidade.join("; ")}`)!)

  const sinaisMeningeos = SINAIS_MENINGEOS_RADICULARES.map((item) =>
    formatExamItem(item.label, d?.sinaisMeningeosRadiculares?.[item.id]),
  ).filter((v): v is string => !!v)
  if (sinaisMeningeos.length) lines.push(sentence(`Sinais meníngeos e radiculares: ${sinaisMeningeos.join("; ")}`)!)

  const equilibrioMarcha = EQUILIBRIO_MARCHA_ITENS.map((item) =>
    formatExamItem(item.label, d?.equilibrioMarcha?.[item.id]),
  ).filter((v): v is string => !!v)
  if (equilibrioMarcha.length) lines.push(sentence(`Equilíbrio e marcha: ${equilibrioMarcha.join("; ")}`)!)

  if (d?.observacoes) lines.push(sentence(d.observacoes)!)

  return lines.join("\n")
}
