"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SymptomReviewBlock } from "@/components/anamnesis/fields"
import { SISTEMAS } from "@/lib/anamnesis-schema/revisao-sistemas"

export function RevisaoSistemasSection() {
  return (
    <Accordion multiple defaultValue={[SISTEMAS[0]?.id]}>
      {SISTEMAS.map((sistema) => (
        <AccordionItem key={sistema.id} value={sistema.id}>
          <AccordionTrigger>{sistema.label}</AccordionTrigger>
          <AccordionContent>
            <SymptomReviewBlock path={`revisaoSistemas.sistemas.${sistema.id}`} system={sistema} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
