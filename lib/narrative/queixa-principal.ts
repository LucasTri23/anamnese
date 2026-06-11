import type { AnamnesisData } from "@/lib/types"

import { sentence } from "./utils"

export function generateQueixaPrincipal(data: AnamnesisData): string {
  const d = data.queixaPrincipal
  const parts: string[] = []

  if (d.texto) {
    let texto = `Paciente refere ${d.texto.trim()}`
    if (d.duracao) texto += `, com duração de ${d.duracao}`
    parts.push(sentence(texto)!)
  }

  if (d.registroAspas) {
    parts.push(`Relato em palavras do paciente: "${d.registroAspas.trim().replace(/^"|"$/g, "")}".`)
  }

  if (d.observacoes) parts.push(sentence(d.observacoes)!)

  return parts.join(" ")
}
