"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ExamItemField, MrcStrengthField, ReflexGradeField, TextAreaField } from "@/components/anamnesis/fields"
import {
  COORDENACAO_ITENS,
  EQUILIBRIO_MARCHA_ITENS,
  ESTADO_MENTAL_ITENS,
  MOTRICIDADE_ITENS_SIMPLES,
  NERVOS_CRANIANOS,
  REFLEXOS_OSTEOTENDINOSOS,
  REFLEXOS_SUPERFICIAIS_PATOLOGICOS,
  SENSIBILIDADE_ITENS,
  SINAIS_MENINGEOS_RADICULARES,
} from "@/lib/anamnesis-schema/exame-neurologico"
import { EXAM_STATUS_OPTIONS, PRESENTE_AUSENTE_OPTIONS } from "@/lib/anamnesis-schema/options"

export function ExameNeurologicoSection() {
  return (
    <div className="flex flex-col gap-4">
      <Accordion multiple defaultValue={["estadoMental"]}>
        <AccordionItem value="estadoMental">
          <AccordionTrigger>1. Estado mental</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {ESTADO_MENTAL_ITENS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.estadoMental.${item.id}`}
                  label={item.label}
                  statusOptions={EXAM_STATUS_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="nervosCranianos">
          <AccordionTrigger>2. Nervos cranianos (I-XII)</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {NERVOS_CRANIANOS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.nervosCranianos.${item.id}`}
                  label={item.label}
                  statusOptions={EXAM_STATUS_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="motricidade">
          <AccordionTrigger>3. Motricidade</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              <MrcStrengthField path="exameNeurologico.motricidade.forca" />
              {MOTRICIDADE_ITENS_SIMPLES.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.motricidade.${item.id}`}
                  label={item.label}
                  statusOptions={EXAM_STATUS_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="coordenacao">
          <AccordionTrigger>4. Coordenação</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {COORDENACAO_ITENS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.coordenacao.${item.id}`}
                  label={item.label}
                  statusOptions={EXAM_STATUS_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rot">
          <AccordionTrigger>5. Reflexos osteotendinosos</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {REFLEXOS_OSTEOTENDINOSOS.map((item) => (
                <ReflexGradeField
                  key={item.id}
                  path={`exameNeurologico.reflexosOsteotendinosos.${item.id}`}
                  label={item.label}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="reflexosSuperficiais">
          <AccordionTrigger>6. Reflexos superficiais e patológicos</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {REFLEXOS_SUPERFICIAIS_PATOLOGICOS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.reflexosSuperficiaisPatologicos.${item.id}`}
                  label={item.label}
                  statusOptions={PRESENTE_AUSENTE_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sensibilidade">
          <AccordionTrigger>7. Sensibilidade</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {SENSIBILIDADE_ITENS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.sensibilidade.${item.id}`}
                  label={item.label}
                  statusOptions={EXAM_STATUS_OPTIONS}
                  withTopografia
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sinaisMeningeos">
          <AccordionTrigger>8. Sinais meníngeos e radiculares</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {SINAIS_MENINGEOS_RADICULARES.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.sinaisMeningeosRadiculares.${item.id}`}
                  label={item.label}
                  statusOptions={PRESENTE_AUSENTE_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="equilibrioMarcha">
          <AccordionTrigger>9. Equilíbrio e marcha</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {EQUILIBRIO_MARCHA_ITENS.map((item) => (
                <ExamItemField
                  key={item.id}
                  path={`exameNeurologico.equilibrioMarcha.${item.id}`}
                  label={item.label}
                  statusOptions={PRESENTE_AUSENTE_OPTIONS}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <TextAreaField path="exameNeurologico.observacoes" label="Observações gerais" rows={3} />
    </div>
  )
}
