"use client"

import { TextAreaField } from "@/components/anamnesis/fields"

export function CondutaSection() {
  return (
    <div className="flex flex-col gap-4">
      <TextAreaField path="conduta.examesSolicitados" label="Exames solicitados" rows={2} />
      <TextAreaField path="conduta.medicacoesPrescritas" label="Medicações prescritas" rows={2} />
      <TextAreaField path="conduta.orientacoes" label="Orientações ao paciente" rows={2} />
      <TextAreaField path="conduta.encaminhamentos" label="Encaminhamentos" rows={2} />
      <TextAreaField path="conduta.retorno" label="Retorno" rows={2} />
      <TextAreaField
        path="conduta.sinaisAlarme"
        label="Sinais de alarme (orientar o paciente a procurar atendimento)"
        rows={2}
      />
      <TextAreaField path="conduta.planoTerapeutico" label="Plano terapêutico" rows={3} />
      <TextAreaField path="conduta.observacoes" label="Observações" rows={3} />
    </div>
  )
}
