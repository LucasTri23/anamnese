"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Copy, FileText, Trash2 } from "lucide-react"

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
import { Card, CardContent } from "@/components/ui/card"
import { deleteAnamnesis, duplicateAnamnesis } from "@/lib/actions/anamnesis"
import type { AnamnesisStatus } from "@/lib/types"

export interface AnamnesisListItem {
  id: string
  patient_name: string | null
  status: AnamnesisStatus
  updated_at: string
}

export function AnamnesisList({ items }: { items: AnamnesisListItem[] }) {
  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Nenhuma anamnese encontrada.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <Card key={item.id}>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Link href={`/anamnese/${item.id}`} className="font-medium hover:underline">
                  {item.patient_name?.trim() || "Sem nome"}
                </Link>
                <Badge variant={item.status === "finalized" ? "secondary" : "outline"}>
                  {item.status === "finalized" ? "Finalizada" : "Rascunho"}
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground">
                Atualizado{" "}
                {formatDistanceToNow(new Date(item.updated_at), { addSuffix: true, locale: ptBR })}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" render={<Link href={`/anamnese/${item.id}`} />}>
                {item.status === "finalized" ? "Abrir" : "Continuar"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                render={<Link href={`/anamnese/${item.id}/relatorio`} />}
              >
                <FileText />
                Relatório
              </Button>

              <form action={duplicateAnamnesis.bind(null, item.id)}>
                <Button type="submit" size="sm" variant="ghost">
                  <Copy />
                  Duplicar
                </Button>
              </form>

              <AlertDialog>
                <AlertDialogTrigger render={<Button size="sm" variant="ghost" />}>
                  <Trash2 />
                  Excluir
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Excluir esta anamnese?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta ação não pode ser desfeita. Todos os dados preenchidos para{" "}
                      {item.patient_name?.trim() || "este paciente"} serão apagados
                      permanentemente.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <form action={deleteAnamnesis.bind(null, item.id)}>
                      <AlertDialogAction type="submit" variant="destructive" className="w-full">
                        Sim, excluir
                      </AlertDialogAction>
                    </form>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
