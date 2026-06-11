"use client"

import {
  ScaleField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/anamnesis/fields"
import {
  COLORACAO_PELE_OPTIONS,
  ESTADO_NUTRICIONAL_OPTIONS,
  HIDRATACAO_OPTIONS,
  NIVEL_CONSCIENCIA_OPTIONS,
  ORIENTACAO_OPTIONS,
} from "@/lib/anamnesis-schema/options"

export function ExameFisicoGeralSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="exameFisicoGeral.estadoGeral" label="Estado geral" />
        <SelectField
          path="exameFisicoGeral.nivelConsciencia"
          label="Nível de consciência"
          options={NIVEL_CONSCIENCIA_OPTIONS}
        />
      </div>
      <SelectField
        path="exameFisicoGeral.orientacao"
        label="Orientação"
        options={ORIENTACAO_OPTIONS}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="exameFisicoGeral.facies" label="Fácies" />
        <TextField path="exameFisicoGeral.atitude" label="Atitude" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="exameFisicoGeral.decubito" label="Decúbito preferencial" />
        <SelectField
          path="exameFisicoGeral.estadoNutricional"
          label="Estado nutricional"
          options={ESTADO_NUTRICIONAL_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          path="exameFisicoGeral.hidratacao"
          label="Hidratação"
          options={HIDRATACAO_OPTIONS}
        />
        <SelectField
          path="exameFisicoGeral.coloracaoPele"
          label="Coloração da pele/mucosas"
          options={COLORACAO_PELE_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="exameFisicoGeral.mucosas" label="Mucosas" />
        <TextField path="exameFisicoGeral.cianose" label="Cianose" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="exameFisicoGeral.icterícia" label="Icterícia" />
        <TextField path="exameFisicoGeral.edema" label="Edema" />
      </div>
      <TextField path="exameFisicoGeral.linfonodos" label="Linfonodos" />

      <div className="rounded-lg border border-border p-3">
        <h4 className="mb-3 text-sm font-medium">Sinais vitais</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <TextField path="exameFisicoGeral.sinaisVitais.pa" label="PA (mmHg)" />
          <TextField path="exameFisicoGeral.sinaisVitais.fc" label="FC (bpm)" />
          <TextField path="exameFisicoGeral.sinaisVitais.fr" label="FR (irpm)" />
          <TextField path="exameFisicoGeral.sinaisVitais.temperatura" label="Temperatura (°C)" />
          <TextField path="exameFisicoGeral.sinaisVitais.saturacao" label="SatO₂ (%)" />
          <TextField path="exameFisicoGeral.sinaisVitais.peso" label="Peso (kg)" />
          <TextField path="exameFisicoGeral.sinaisVitais.altura" label="Altura (cm)" />
          <TextField path="exameFisicoGeral.sinaisVitais.imc" label="IMC" />
        </div>
        <div className="mt-3">
          <ScaleField
            path="exameFisicoGeral.sinaisVitais.dor"
            label="Escala de dor (0-10)"
            min={0}
            max={10}
          />
        </div>
      </div>

      <TextAreaField path="exameFisicoGeral.observacoes" label="Observações" rows={3} />
    </div>
  )
}
