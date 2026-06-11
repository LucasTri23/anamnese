"use client"

import { TextAreaField } from "@/components/anamnesis/fields"

export function AntecedentesFisiologicosSection() {
  return (
    <div className="flex flex-col gap-4">
      <TextAreaField
        path="antecedentesFisiologicos.gestacaoParto"
        label="Gestação e parto"
        description="Intercorrências na gestação, tipo de parto, prematuridade, etc."
        rows={2}
      />
      <TextAreaField
        path="antecedentesFisiologicos.desenvolvimentoNeuropsicomotor"
        label="Desenvolvimento neuropsicomotor"
        rows={2}
      />
      <TextAreaField path="antecedentesFisiologicos.vacinacao" label="Vacinação" rows={2} />
      <TextAreaField path="antecedentesFisiologicos.sono" label="Sono" rows={2} />
      <TextAreaField path="antecedentesFisiologicos.alimentacao" label="Alimentação" rows={2} />
      <TextAreaField
        path="antecedentesFisiologicos.atividadeFisica"
        label="Atividade física"
        rows={2}
      />
      <TextAreaField
        path="antecedentesFisiologicos.cicloMenstrual"
        label="Ciclo menstrual (quando aplicável)"
        rows={2}
      />
      <TextAreaField
        path="antecedentesFisiologicos.gestacoesPartosAbortos"
        label="Gestações, partos e abortos (quando aplicável)"
        rows={2}
      />
      <TextAreaField
        path="antecedentesFisiologicos.historiaSexual"
        label="História sexual (quando relevante)"
        rows={2}
      />
      <TextAreaField path="antecedentesFisiologicos.observacoes" label="Observações" rows={3} />
    </div>
  )
}
