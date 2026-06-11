"use client"

import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/anamnesis/fields"
import {
  ATIVIDADE_FISICA_OPTIONS,
  ETILISMO_OPTIONS,
  SIM_NAO_OPTIONS,
  TABAGISMO_OPTIONS,
} from "@/lib/anamnesis-schema/options"

export function HabitosVidaSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          path="habitosVida.tabagismoStatus"
          label="Tabagismo"
          options={TABAGISMO_OPTIONS}
        />
        <TextField
          path="habitosVida.cargaTabagica"
          label="Carga tabágica"
          placeholder="Ex.: 20 anos-maço"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField path="habitosVida.etilismo" label="Etilismo" options={ETILISMO_OPTIONS} />
        <SelectField
          path="habitosVida.drogasIlicitas"
          label="Uso de drogas ilícitas"
          options={SIM_NAO_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="habitosVida.drogasTipo" label="Tipo de droga(s)" />
        <TextField path="habitosVida.drogasFrequencia" label="Frequência de uso" />
      </div>

      <SelectField
        path="habitosVida.atividadeFisica"
        label="Atividade física"
        options={ATIVIDADE_FISICA_OPTIONS}
      />

      <TextAreaField path="habitosVida.alimentacao" label="Alimentação" rows={2} />
      <TextAreaField path="habitosVida.sono" label="Sono" rows={2} />
      <TextAreaField path="habitosVida.trabalho" label="Trabalho" rows={2} />
      <TextAreaField
        path="habitosVida.exposicaoOcupacional"
        label="Exposição ocupacional"
        rows={2}
      />
      <TextAreaField path="habitosVida.lazer" label="Lazer" rows={2} />
      <TextAreaField path="habitosVida.redeApoio" label="Rede de apoio" rows={2} />
      <TextAreaField path="habitosVida.observacoes" label="Observações" rows={3} />
    </div>
  )
}
