"use client"

import {
  RepeaterField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/anamnesis/fields"
import { FAMILY_CONDITION_OPTIONS, PARENTESCO_OPTIONS } from "@/lib/anamnesis-schema/options"
import type { FamilyHistoryItem } from "@/lib/types"

export function AntecedentesFamiliaresSection() {
  return (
    <div className="flex flex-col gap-4">
      <RepeaterField<FamilyHistoryItem>
        path="antecedentesFamiliares.historico"
        label="Histórico familiar"
        addLabel="Adicionar condição"
        emptyMessage="Nenhuma condição familiar cadastrada."
        createItem={() => ({ id: crypto.randomUUID() })}
        renderItem={(_item, index) => (
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <SelectField
                path={`antecedentesFamiliares.historico.${index}.condicao`}
                label="Condição"
                options={FAMILY_CONDITION_OPTIONS}
              />
              <SelectField
                path={`antecedentesFamiliares.historico.${index}.parentesco`}
                label="Parentesco"
                options={PARENTESCO_OPTIONS}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                path={`antecedentesFamiliares.historico.${index}.idadeDiagnostico`}
                label="Idade ao diagnóstico"
              />
              <TextField
                path={`antecedentesFamiliares.historico.${index}.situacaoAtual`}
                label="Situação atual"
                placeholder="Ex.: vivo, em tratamento, óbito"
              />
            </div>
            <TextField
              path={`antecedentesFamiliares.historico.${index}.observacoes`}
              label="Observações"
            />
          </div>
        )}
      />

      <TextAreaField path="antecedentesFamiliares.observacoes" label="Observações gerais" rows={3} />
    </div>
  )
}
