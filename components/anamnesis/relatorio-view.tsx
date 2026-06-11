"use client"

import * as React from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"
import { ArrowLeft, Copy, Download, Loader2, Printer, RefreshCw } from "lucide-react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { generateReport, saveReportText } from "@/lib/actions/anamnesis"
import type { AnamnesisRecord, ProfessionalProfile } from "@/lib/types"

type SaveStatus = "idle" | "saving" | "saved" | "error"

const SAVE_DELAY_MS = 1000

function slugify(value: string): string {
  return (
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "anamnese"
  )
}

export function RelatorioView({
  anamnesis,
  profile,
}: {
  anamnesis: AnamnesisRecord
  profile?: ProfessionalProfile | null
}) {
  const [text, setText] = React.useState(anamnesis.report_text ?? "")
  const [generatedAt, setGeneratedAt] = React.useState<Date | null>(
    anamnesis.report_generated_at ? new Date(anamnesis.report_generated_at) : null
  )
  const [generating, setGenerating] = React.useState(false)
  const [exporting, setExporting] = React.useState(false)
  const [saveStatus, setSaveStatus] = React.useState<SaveStatus>("idle")
  const saveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [])

  const handleGenerate = async () => {
    setGenerating(true)
    const result = await generateReport(anamnesis.id)
    setGenerating(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    setText(result.reportText!)
    setGeneratedAt(new Date(result.reportGeneratedAt!))
    setSaveStatus("idle")
    toast.success("Texto gerado a partir dos dados da anamnese.")
  }

  const handleChange = (value: string) => {
    setText(value)
    setSaveStatus("saving")

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(async () => {
      const result = await saveReportText(anamnesis.id, value)
      if (result.error) {
        setSaveStatus("error")
        toast.error(result.error)
        return
      }
      setSaveStatus("saved")
    }, SAVE_DELAY_MS)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success("Texto copiado para a área de transferência.")
    } catch {
      toast.error("Não foi possível copiar o texto.")
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExportPdf = async () => {
    setExporting(true)
    try {
      const [{ pdf }, { AnamnesisPdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/lib/pdf/anamnesis-document"),
      ])
      const blob = await pdf(
        <AnamnesisPdfDocument reportText={text} anamnesis={anamnesis} profile={profile} />
      ).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `anamnese-${slugify(patientName)}.pdf`
      link.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error("Não foi possível gerar o PDF.")
    } finally {
      setExporting(false)
    }
  }

  const patientName = anamnesis.patient_name?.trim() || "Sem nome"

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-col gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            className="w-fit"
            render={<Link href={`/anamnese/${anamnesis.id}`} />}
          >
            <ArrowLeft />
            Voltar à anamnese
          </Button>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold">Relatório — {patientName}</h1>
            <Badge variant={anamnesis.status === "finalized" ? "secondary" : "outline"}>
              {anamnesis.status === "finalized" ? "Finalizada" : "Rascunho"}
            </Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy} disabled={!text}>
            <Copy />
            Copiar
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint} disabled={!text}>
            <Printer />
            Imprimir
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportPdf} disabled={!text || exporting}>
            {exporting ? <Loader2 className="animate-spin" /> : <Download />}
            {exporting ? "Gerando PDF..." : "Exportar PDF"}
          </Button>

          {text ? (
            <AlertDialog>
              <AlertDialogTrigger render={<Button size="sm" disabled={generating} />}>
                {generating ? <Loader2 className="animate-spin" /> : <RefreshCw />}
                {generating ? "Gerando..." : "Atualizar texto"}
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Atualizar o texto do relatório?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Isso irá gerar um novo texto a partir dos dados atuais da anamnese e substituirá o
                    conteúdo atual deste relatório, incluindo eventuais edições manuais.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleGenerate}>Sim, atualizar</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          ) : (
            <Button size="sm" onClick={handleGenerate} disabled={generating}>
              {generating ? <Loader2 className="animate-spin" /> : <RefreshCw />}
              {generating ? "Gerando..." : "Gerar texto"}
            </Button>
          )}
        </div>
      </div>

      <Card className="print:border-none print:shadow-none">
        <CardHeader className="print:hidden">
          <CardTitle>Texto do relatório</CardTitle>
          <CardDescription>
            {generatedAt
              ? `Gerado ${formatDistanceToNow(generatedAt, { addSuffix: true, locale: ptBR })}. Você pode editar o texto livremente — as alterações são salvas automaticamente.`
              : "Clique em \"Gerar texto\" para criar automaticamente um relatório formal a partir das informações preenchidas na anamnese. Depois, edite livremente conforme necessário."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {text ? (
            <>
              <Textarea
                value={text}
                onChange={(e) => handleChange(e.target.value)}
                className="min-h-[60vh] font-mono text-sm leading-relaxed whitespace-pre-wrap print:hidden"
              />
              <div className="text-xs text-muted-foreground print:hidden">
                {saveStatus === "saving" && "Salvando..."}
                {saveStatus === "saved" && "Edições salvas."}
                {saveStatus === "error" && "Erro ao salvar edições."}
              </div>
              <pre className="hidden font-sans text-sm whitespace-pre-wrap print:block">{text}</pre>
            </>
          ) : (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Nenhum texto gerado ainda.
            </p>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground print:block">
        Este documento foi gerado a partir de informações estruturadas registradas pelo profissional
        responsável e tem caráter de apoio à documentação clínica, não substituindo o julgamento e a
        responsabilidade profissional.
      </p>
    </div>
  )
}
