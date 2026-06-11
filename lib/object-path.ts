// Utilitários para ler/escrever valores em caminhos aninhados (ex: "exameNeurologico.motricidade.forca.msd")

export function getPath<T = unknown>(obj: unknown, path: string): T | undefined {
  const parts = path.split(".")
  let current: unknown = obj
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined
    current = (current as Record<string, unknown>)[part]
  }
  return current as T | undefined
}

export function setPath<T extends object>(obj: T, path: string, value: unknown): T {
  const parts = path.split(".")
  const result: Record<string, unknown> = Array.isArray(obj)
    ? [...(obj as unknown as unknown[])] as unknown as Record<string, unknown>
    : { ...(obj as unknown as Record<string, unknown>) }

  let current: Record<string, unknown> = result
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]
    const existing = current[key]
    const next: Record<string, unknown> =
      existing && typeof existing === "object"
        ? Array.isArray(existing)
          ? ([...existing] as unknown as Record<string, unknown>)
          : { ...(existing as Record<string, unknown>) }
        : {}
    current[key] = next
    current = next
  }
  current[parts[parts.length - 1]] = value
  return result as unknown as T
}
