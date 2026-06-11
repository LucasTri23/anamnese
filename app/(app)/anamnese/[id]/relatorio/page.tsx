import { notFound, redirect } from "next/navigation"

import { RelatorioView } from "@/components/anamnesis/relatorio-view"
import { createClient } from "@/lib/supabase/server"
import type { AnamnesisRecord, ProfessionalProfile } from "@/lib/types"

export default async function RelatorioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  const { data: anamnesis } = await supabase
    .from("anamneses")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single<AnamnesisRecord>()

  if (!anamnesis) notFound()

  const { data: profile } = await supabase
    .from("professional_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle<ProfessionalProfile>()

  return <RelatorioView anamnesis={anamnesis} profile={profile ?? null} />
}
