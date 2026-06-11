"use client"

import { ExamItemField, TextAreaField } from "@/components/anamnesis/fields"
import { SEGMENTOS } from "@/lib/anamnesis-schema/exame-segmentar"
import { EXAM_STATUS_OPTIONS } from "@/lib/anamnesis-schema/options"

export function ExameFisicoSegmentarSection() {
  return (
    <div className="flex flex-col gap-3">
      {SEGMENTOS.map((segmento) => (
        <ExamItemField
          key={segmento.id}
          path={`exameFisicoSegmentar.segmentos.${segmento.id}`}
          label={segmento.label}
          statusOptions={EXAM_STATUS_OPTIONS}
        />
      ))}

      <TextAreaField path="exameFisicoSegmentar.observacoes" label="Observações" rows={3} />
    </div>
  )
}
