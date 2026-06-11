"use client"

import {
  DateField,
  SelectField,
  TextAreaField,
  TextField,
  TimeField,
} from "@/components/anamnesis/fields"
import {
  ESTADO_CIVIL_OPTIONS,
  ESCOLARIDADE_OPTIONS,
  FONTE_INFORMACOES_OPTIONS,
  GRAU_CONFIABILIDADE_OPTIONS,
  IDENTIDADE_GENERO_OPTIONS,
  SEXO_OPTIONS,
} from "@/lib/anamnesis-schema/options"

export function IdentificacaoSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="identificacao.nomeCompleto" label="Nome completo" required />
        <TextField path="identificacao.idade" label="Idade" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <DateField path="identificacao.dataNascimento" label="Data de nascimento" />
        <SelectField path="identificacao.sexo" label="Sexo" options={SEXO_OPTIONS} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          path="identificacao.identidadeGenero"
          label="Identidade de gênero"
          options={IDENTIDADE_GENERO_OPTIONS}
        />
        <SelectField
          path="identificacao.estadoCivil"
          label="Estado civil"
          options={ESTADO_CIVIL_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="identificacao.profissao" label="Profissão / ocupação" />
        <SelectField
          path="identificacao.escolaridade"
          label="Escolaridade"
          options={ESCOLARIDADE_OPTIONS}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="identificacao.naturalidade" label="Naturalidade" />
        <TextField path="identificacao.procedencia" label="Procedência" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="identificacao.religiao" label="Religião" />
        <TextField path="identificacao.acompanhante" label="Acompanhante" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          path="identificacao.grauParentescoAcompanhante"
          label="Grau de parentesco do acompanhante"
        />
        <SelectField
          path="identificacao.grauConfiabilidade"
          label="Grau de confiabilidade do informante"
          options={GRAU_CONFIABILIDADE_OPTIONS}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <DateField path="identificacao.dataAvaliacao" label="Data da avaliação" />
        <TimeField path="identificacao.horarioAvaliacao" label="Horário da avaliação" />
        <TextField path="identificacao.localAvaliacao" label="Local da avaliação" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          path="identificacao.fonteInformacoes"
          label="Fonte das informações"
          options={FONTE_INFORMACOES_OPTIONS}
        />
        <TextField
          path="identificacao.fonteInformacoesOutro"
          label="Especifique a fonte (se 'Outro')"
        />
      </div>

      <TextAreaField path="identificacao.observacoes" label="Observações" rows={3} />
    </div>
  )
}
