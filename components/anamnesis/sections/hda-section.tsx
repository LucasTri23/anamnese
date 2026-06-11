"use client"

import { SelectField, TextAreaField, TextField } from "@/components/anamnesis/fields"
import { MODO_INICIO_OPTIONS } from "@/lib/anamnesis-schema/options"

export function HdaSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="hda.inicioSintomas" label="Início dos sintomas" placeholder="Ex.: há 5 dias" />
        <SelectField path="hda.modoInicio" label="Modo de início" options={MODO_INICIO_OPTIONS} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="hda.localizacao" label="Localização" />
        <TextField path="hda.irradiacao" label="Irradiação" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="hda.caracteristica" label="Característica / qualidade" />
        <TextField path="hda.intensidade" label="Intensidade" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField path="hda.frequencia" label="Frequência" />
        <TextField path="hda.duracao" label="Duração dos episódios" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextAreaField path="hda.fatoresMelhora" label="Fatores de melhora" rows={2} />
        <TextAreaField path="hda.fatoresPiora" label="Fatores de piora" rows={2} />
      </div>
      <TextAreaField path="hda.sintomasAssociados" label="Sintomas associados" rows={2} />
      <TextAreaField path="hda.evolucao" label="Evolução do quadro" rows={2} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextAreaField path="hda.tratamentosRealizados" label="Tratamentos já realizados" rows={2} />
        <TextAreaField path="hda.medicamentosUtilizados" label="Medicamentos utilizados" rows={2} />
      </div>
      <TextAreaField path="hda.respostaTratamento" label="Resposta ao tratamento" rows={2} />
      <TextAreaField path="hda.episodiosPrevios" label="Episódios prévios semelhantes" rows={2} />
      <TextAreaField path="hda.impactoFuncional" label="Impacto funcional" rows={2} />
      <TextAreaField
        path="hda.narrativaLivre"
        label="Narrativa livre adicional"
        description="Texto livre complementar para detalhes que não couberam nos campos acima."
        rows={4}
      />
    </div>
  )
}
