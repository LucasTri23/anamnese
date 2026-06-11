"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { calculateProgress, isSectionFilled, mergeWithDefaults, SECTIONS } from "@/lib/anamnesis-schema"
import { finalizeAnamnesis, reopenAnamnesis, saveAnamnesisData } from "@/lib/actions/anamnesis"
import type { AnamnesisData, AnamnesisRecord, SectionId } from "@/lib/types"
import { cn } from "@/lib/utils"
import { AnamnesisFormProvider, useAnamnesisForm } from "./form-context"
import { SECTION_COMPONENTS } from "./sections"

type SaveStatus = "idle" | "saving" | "saved" | "error"

const AUTOSAVE_DELAY_MS = 1500

export function AnamnesisForm({ anamnesis }: { anamnesis: AnamnesisRecord }) {
  const initialData = React.useMemo(() => mergeWithDefaults(anamnesis.data), [anamnesis.data])
  const [saveStatus, setSaveStatus] = React.useState<SaveStatus>("idle")
  const [lastSavedAt, setLastSavedAt] = React.useState<Date | null>(
    anamnesis.updated_at ? new Date(anamnesis.updated_at) : null
  )

  const latestDataRef = React.useRef<AnamnesisData>(initialData)
  const saveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const isFirstChangeRef = React.useRef(true)

  const performSave = React.useCallback(
    async (data: AnamnesisData) => {
      setSaveStatus("saving")
      const result = await saveAnamnesisData(anamnesis.id, data)
      if (result.error) {
        setSaveStatus("error")
        toast.error(result.error)
        return
      }
      setSaveStatus("saved")
      setLastSavedAt(new Date(result.savedAt!))
    },
    [anamnesis.id]
  )

  const handleChange = React.useCallback(
    (data: AnamnesisData) => {
      latestDataRef.current = data

      if (isFirstChangeRef.current) {
        isFirstChangeRef.current = false
        return
      }

      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(() => {
        performSave(latestDataRef.current)
      }, AUTOSAVE_DELAY_MS)
    },
    [performSave]
  )

  React.useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [])

  const handleManualSave = React.useCallback(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    void performSave(latestDataRef.current)
  }, [performSave])

  return (
    <AnamnesisFormProvider initialData={initialData} onChange={handleChange}>
      <AnamnesisFormBody
        anamnesis={anamnesis}
        saveStatus={saveStatus}
        lastSavedAt={lastSavedAt}
        onManualSave={handleManualSave}
        getCurrentData={() => latestDataRef.current}
      />
    </AnamnesisFormProvider>
  )
}

function SaveIndicator({ status, lastSavedAt }: { status: SaveStatus; lastSavedAt: Date | null }) {
  const [, forceTick] = React.useReducer((x: number) => x + 1, 0)

  React.useEffect(() => {
    const interval = setInterval(forceTick, 10_000)
    return () => clearInterval(interval)
  }, [])

  if (status === "saving") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="size-3 animate-spin" />
        Salvando...
      </span>
    )
  }

  if (status === "error") {
    return <span className="text-xs text-destructive">Erro ao salvar</span>
  }

  if (lastSavedAt) {
    return (
      <span className="text-xs text-muted-foreground">
        Salvo {formatDistanceToNow(lastSavedAt, { addSuffix: true, locale: ptBR })}
      </span>
    )
  }

  return <span className="text-xs text-muted-foreground">Ainda não salvo</span>
}

function AnamnesisFormBody({
  anamnesis,
  saveStatus,
  lastSavedAt,
  onManualSave,
  getCurrentData,
}: {
  anamnesis: AnamnesisRecord
  saveStatus: SaveStatus
  lastSavedAt: Date | null
  onManualSave: () => void
  getCurrentData: () => AnamnesisData
}) {
  const router = useRouter()
  const { data } = useAnamnesisForm()
  const [activeSection, setActiveSection] = React.useState<SectionId>(SECTIONS[0].id)
  const [finalizing, setFinalizing] = React.useState(false)
  const [reopening, setReopening] = React.useState(false)

  const progress = calculateProgress(data)
  const activeIndex = SECTIONS.findIndex((section) => section.id === activeSection)
  const activeMeta = SECTIONS[activeIndex]
  const ActiveSectionComponent = SECTION_COMPONENTS[activeSection]
  const patientName = data.identificacao?.nomeCompleto?.trim() || "Nova anamnese"
  const isFinalized = anamnesis.status === "finalized"

  const goTo = (index: number) => {
    if (index < 0 || index >= SECTIONS.length) return
    setActiveSection(SECTIONS[index].id)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleFinalize = async () => {
    const current = getCurrentData()
    if (!current.identificacao?.nomeCompleto?.trim()) {
      toast.error("Preencha o nome completo do paciente antes de finalizar.")
      setActiveSection("identificacao")
      return
    }
    if (!current.queixaPrincipal?.texto?.trim()) {
      toast.error("Preencha a queixa principal antes de finalizar.")
      setActiveSection("queixaPrincipal")
      return
    }

    setFinalizing(true)
    const result = await finalizeAnamnesis(anamnesis.id, current)
    setFinalizing(false)

    if (result.error) {
      toast.error(result.error)
      return
    }
    toast.success("Anamnese finalizada.")
    router.refresh()
  }

  const handleReopen = async () => {
    setReopening(true)
    await reopenAnamnesis(anamnesis.id)
    setReopening(false)
    toast.success("Anamnese reaberta para edição.")
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle className="text-xl">{patientName}</CardTitle>
            <Badge variant={isFinalized ? "secondary" : "outline"} className="w-fit">
              {isFinalized ? "Finalizada" : "Rascunho"}
            </Badge>
          </div>
          <div className="flex flex-col items-end gap-2">
            <SaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />
            <div className="flex flex-wrap justify-end gap-2">
              {isFinalized ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleReopen} disabled={reopening}>
                    {reopening ? "Reabrindo..." : "Reabrir para edição"}
                  </Button>
                  <Button size="sm" render={<Link href={`/anamnese/${anamnesis.id}/relatorio`} />}>
                    Ver relatório
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" size="sm" onClick={onManualSave} disabled={saveStatus === "saving"}>
                    Salvar agora
                  </Button>
                  <Button size="sm" onClick={handleFinalize} disabled={finalizing}>
                    {finalizing ? "Finalizando..." : "Finalizar anamnese"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progresso do preenchimento</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[260px_1fr] lg:items-start">
        <nav className="hidden flex-col gap-1 lg:flex">
          {SECTIONS.map((section, index) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                section.id === activeSection
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              <span
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  isSectionFilled(data, section.id)
                    ? "bg-emerald-500"
                    : section.id === activeSection
                      ? "bg-primary-foreground/50"
                      : "bg-muted-foreground/30"
                )}
              />
              <span className="truncate">
                {index + 1}. {section.shortTitle}
              </span>
            </button>
          ))}
        </nav>

        <div className="lg:hidden">
          <Select value={activeSection} onValueChange={(value) => setActiveSection(value as SectionId)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SECTIONS.map((section, index) => (
                <SelectItem key={section.id} value={section.id}>
                  {index + 1}. {section.shortTitle}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{activeMeta.title}</CardTitle>
            <CardDescription>{activeMeta.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ActiveSectionComponent />
          </CardContent>
          <CardFooter className="flex justify-between gap-2 pb-4">
            <Button variant="outline" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0}>
              Anterior
            </Button>
            <Button
              variant="outline"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === SECTIONS.length - 1}
            >
              Próxima
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
