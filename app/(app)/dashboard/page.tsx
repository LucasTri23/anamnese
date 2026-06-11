import { Plus, Search } from "lucide-react"

import { AnamnesisList } from "@/components/dashboard/anamnesis-list"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createAnamnesis } from "@/lib/actions/anamnesis"
import { createClient } from "@/lib/supabase/server"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>
}) {
  const { q, status } = await searchParams
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let query = supabase
    .from("anamneses")
    .select("id, patient_name, status, updated_at")
    .eq("user_id", user!.id)
    .order("updated_at", { ascending: false })

  if (q) {
    query = query.ilike("patient_name", `%${q}%`)
  }
  if (status === "draft" || status === "finalized") {
    query = query.eq("status", status)
  }

  const { data: anamneses } = await query

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Painel</h1>
          <p className="text-sm text-muted-foreground">
            Suas anamneses cadastradas. Continue um rascunho ou inicie uma nova avaliação.
          </p>
        </div>
        <form action={createAnamnesis}>
          <Button type="submit">
            <Plus />
            Nova anamnese
          </Button>
        </form>
      </div>

      <form className="flex flex-wrap gap-2" method="get">
        <div className="relative max-w-xs flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            name="q"
            placeholder="Buscar por nome do paciente..."
            defaultValue={q ?? ""}
            className="pl-8"
          />
        </div>
        <select
          name="status"
          defaultValue={status ?? ""}
          className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
        >
          <option value="">Todos os status</option>
          <option value="draft">Rascunho</option>
          <option value="finalized">Finalizada</option>
        </select>
        <Button type="submit" variant="outline">
          Filtrar
        </Button>
      </form>

      <AnamnesisList items={anamneses ?? []} />
    </div>
  )
}
