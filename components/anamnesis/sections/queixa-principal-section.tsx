"use client"

import { TextAreaField, TextField } from "@/components/anamnesis/fields"

export function QueixaPrincipalSection() {
  return (
    <div className="flex flex-col gap-4">
      <TextAreaField
        path="queixaPrincipal.texto"
        label="Queixa principal"
        description="Motivo da consulta, preferencialmente nas palavras do próprio paciente."
        required
        rows={3}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="queixaPrincipal.duracao" label="Duração" placeholder="Ex.: há 3 dias" />
        <TextField
          path="queixaPrincipal.registroAspas"
          label="Registro entre aspas"
          placeholder='Ex.: "dor no peito que não passa"'
        />
      </div>
      <TextAreaField path="queixaPrincipal.observacoes" label="Observações" rows={3} />
    </div>
  )
}
