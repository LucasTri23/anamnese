export interface SegmentDef {
  id: string
  label: string
}

// Blocos do exame físico segmentar (seção 17)
export const SEGMENTOS: SegmentDef[] = [
  { id: "cabeca_pescoco", label: "Cabeça e pescoço" },
  { id: "torax", label: "Tórax" },
  { id: "aparelho_respiratorio", label: "Aparelho respiratório" },
  { id: "aparelho_cardiovascular", label: "Aparelho cardiovascular" },
  { id: "abdome", label: "Abdome" },
  { id: "geniturinario", label: "Geniturinário (quando aplicável)" },
  { id: "extremidades", label: "Extremidades" },
  { id: "pele", label: "Pele" },
  { id: "osteomuscular", label: "Sistema osteomuscular" },
]
