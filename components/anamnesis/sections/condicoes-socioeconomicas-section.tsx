"use client"

import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/anamnesis/fields"
import { ESCOLARIDADE_OPTIONS, SIM_NAO_OPTIONS } from "@/lib/anamnesis-schema/options"

export function CondicoesSocioeconomicasSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="condicoesSocioeconomicas.moradia" label="Tipo de moradia" />
        <TextField path="condicoesSocioeconomicas.numeroMoradores" label="Número de moradores" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextAreaField
          path="condicoesSocioeconomicas.saneamentoBasico"
          label="Saneamento básico"
          rows={2}
        />
        <SelectField
          path="condicoesSocioeconomicas.aguaTratada"
          label="Água tratada"
          options={SIM_NAO_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="condicoesSocioeconomicas.rendaFamiliar" label="Renda familiar" />
        <SelectField
          path="condicoesSocioeconomicas.escolaridade"
          label="Escolaridade"
          options={ESCOLARIDADE_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="condicoesSocioeconomicas.ocupacao" label="Ocupação" />
        <TextField path="condicoesSocioeconomicas.transporte" label="Transporte utilizado" />
      </div>
      <TextAreaField
        path="condicoesSocioeconomicas.acessoServicosSaude"
        label="Acesso a serviços de saúde"
        rows={2}
      />
      <TextAreaField
        path="condicoesSocioeconomicas.situacaoFamiliar"
        label="Situação familiar"
        rows={2}
      />
      <TextField path="condicoesSocioeconomicas.cuidador" label="Cuidador responsável" />
      <TextAreaField path="condicoesSocioeconomicas.observacoes" label="Observações" rows={3} />
    </div>
  )
}
