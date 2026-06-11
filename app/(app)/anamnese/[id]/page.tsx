import { notFound, redirect } from "next/navigation"

import { AnamnesisForm } from "@/components/anamnesis/anamnesis-form"
import { createClient } from "@/lib/supabase/server"
import type { AnamnesisRecord } from "@/lib/types"

export default async function AnamnesisPage({ params }: { params: Promise<{ id: string }> }) {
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

  return <AnamnesisForm anamnesis={anamnesis} />
}
