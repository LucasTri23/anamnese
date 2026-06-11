"use client"

import { SelectField, TextAreaField, TextField } from "@/components/anamnesis/fields"
import { GRAU_SUSPEICAO_OPTIONS } from "@/lib/anamnesis-schema/options"

export function HipotesesDiagnosticasSection() {
  return (
    <div className="flex flex-col gap-4">
      <TextAreaField
        path="hipotesesDiagnosticas.hipotesePrincipal"
        label="Hipótese diagnóstica principal"
        rows={2}
      />
      <TextAreaField
        path="hipotesesDiagnosticas.hipotesesDiferenciais"
        label="Hipóteses diagnósticas diferenciais"
        rows={2}
      />
      <TextAreaField
        path="hipotesesDiagnosticas.justificativaClinica"
        label="Justificativa clínica"
        rows={3}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          path="hipotesesDiagnosticas.cid"
          label="CID"
          placeholder="Ex.: I10 - Hipertensão essencial"
        />
        <SelectField
          path="hipotesesDiagnosticas.grauSuspeicao"
          label="Grau de suspeição"
          options={GRAU_SUSPEICAO_OPTIONS}
        />
      </div>
    </div>
  )
}
