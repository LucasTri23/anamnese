"use client"

import {
  BooleanToggleField,
  RepeaterField,
  TextAreaField,
  TextField,
} from "@/components/anamnesis/fields"
import type { MedicationItem } from "@/lib/types"

export function AntecedentesPatologicosSection() {
  return (
    <div className="flex flex-col gap-4">
      <TextAreaField
        path="antecedentesPatologicos.doencasPrevias"
        label="Doenças prévias"
        rows={2}
      />
      <TextAreaField path="antecedentesPatologicos.internacoes" label="Internações" rows={2} />
      <TextAreaField path="antecedentesPatologicos.cirurgias" label="Cirurgias" rows={2} />
      <TextAreaField path="antecedentesPatologicos.traumas" label="Traumas" rows={2} />
      <TextAreaField path="antecedentesPatologicos.alergias" label="Alergias" rows={2} />

      <BooleanToggleField
        path="antecedentesPatologicos.usoContinuoMedicamentos"
        label="Uso contínuo de medicamentos"
      />

      <RepeaterField<MedicationItem>
        path="antecedentesPatologicos.medicamentos"
        label="Medicamentos em uso"
        addLabel="Adicionar medicamento"
        emptyMessage="Nenhum medicamento cadastrado."
        createItem={() => ({ id: crypto.randomUUID() })}
        renderItem={(_item, index) => (
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                path={`antecedentesPatologicos.medicamentos.${index}.nome`}
                label="Medicamento"
              />
              <TextField
                path={`antecedentesPatologicos.medicamentos.${index}.dose`}
                label="Dose"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                path={`antecedentesPatologicos.medicamentos.${index}.frequencia`}
                label="Frequência"
              />
              <TextField
                path={`antecedentesPatologicos.medicamentos.${index}.tempoUso`}
                label="Tempo de uso"
              />
            </div>
            <TextField
              path={`antecedentesPatologicos.medicamentos.${index}.observacoes`}
              label="Observações"
            />
          </div>
        )}
      />

      <TextAreaField path="antecedentesPatologicos.transfusoes" label="Transfusões" rows={2} />
      <TextAreaField
        path="antecedentesPatologicos.doencasInfectocontagiosas"
        label="Doenças infectocontagiosas"
        rows={2}
      />
      <TextAreaField
        path="antecedentesPatologicos.doencasCronicas"
        label="Doenças crônicas"
        rows={2}
      />
      <TextAreaField path="antecedentesPatologicos.comorbidades" label="Comorbidades" rows={2} />
      <TextAreaField
        path="antecedentesPatologicos.historicoPsiquiatrico"
        label="Histórico psiquiátrico"
        rows={2}
      />
      <TextAreaField
        path="antecedentesPatologicos.historicoOncologico"
        label="Histórico oncológico"
        rows={2}
      />
      <TextAreaField path="antecedentesPatologicos.observacoes" label="Observações" rows={3} />
    </div>
  )
}
