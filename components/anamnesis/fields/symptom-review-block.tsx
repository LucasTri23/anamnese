"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { SystemDef } from "@/lib/anamnesis-schema/revisao-sistemas"
import type { SymptomStatus, SymptomValue, SystemReviewValue } from "@/lib/types"
import { useFieldValue } from "../form-context"

const STATUS_OPTIONS: { value: SymptomStatus; label: string }[] = [
  { value: "presente", label: "Presente" },
  { value: "ausente", label: "Ausente" },
  { value: "nao_investigado", label: "Não investigado" },
]

interface SymptomReviewBlockProps {
  path: string
  system: SystemDef
}

export function SymptomReviewBlock({ path, system }: SymptomReviewBlockProps) {
  const [value, setValue] = useFieldValue<SystemReviewValue>(path)
  const negaSintomas = value?.negaSintomas ?? false
  const sintomas = value?.sintomas ?? {}

  const updateSintoma = (id: string, patch: Partial<SymptomValue>) => {
    setValue({
      ...(value ?? {}),
      sintomas: { ...sintomas, [id]: { ...sintomas[id], ...patch } },
    })
  }

  const toggleNega = (checked: boolean) => {
    setValue({ ...(value ?? {}), negaSintomas: checked, sintomas: checked ? {} : sintomas })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2">
        <Label htmlFor={`${path}.negaSintomas`}>Paciente nega sintomas neste sistema</Label>
        <Switch id={`${path}.negaSintomas`} checked={negaSintomas} onCheckedChange={toggleNega} />
      </div>

      {!negaSintomas && (
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {system.symptoms.map((symptom) => {
            const symptomValue = sintomas[symptom.id]
            return (
              <div key={symptom.id} className="flex flex-col gap-2 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium">{symptom.label}</span>
                  <RadioGroup
                    value={symptomValue?.status ?? null}
                    onValueChange={(v) => updateSintoma(symptom.id, { status: v as SymptomStatus })}
                    className="flex flex-row gap-3"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <label key={opt.value} className="flex cursor-pointer items-center gap-1.5 text-xs font-normal">
                        <RadioGroupItem value={opt.value} />
                        {opt.label}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
                {symptomValue?.status === "presente" && (
                  <Textarea
                    placeholder="Observações sobre o sintoma (início, frequência, intensidade...)"
                    value={symptomValue?.observacao ?? ""}
                    onChange={(e) => updateSintoma(symptom.id, { observacao: e.target.value })}
                    rows={2}
                  />
                )}
              </div>
            )
          })}
        </div>
      )}

      <Textarea
        placeholder="Observações gerais sobre a revisão deste sistema"
        value={value?.observacoes ?? ""}
        onChange={(e) => setValue({ ...(value ?? {}), observacoes: e.target.value })}
        rows={2}
      />
    </div>
  )
}
