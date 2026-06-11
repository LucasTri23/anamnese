"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createEmptyAnamnesisData } from "@/lib/anamnesis-schema"
import { generateFullReport } from "@/lib/narrative"
import { createClient } from "@/lib/supabase/server"
import type { AnamnesisData, AnamnesisRecord, ProfessionalProfile } from "@/lib/types"

function getPatientName(data: AnamnesisData): string | null {
  const name = data.identificacao?.nomeCompleto?.trim()
  return name ? name : null
}

export async function createAnamnesis() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data, error } = await supabase
    .from("anamneses")
    .insert({ user_id: user.id, data: createEmptyAnamnesisData() })
    .select("id")
    .single()

  if (error || !data) {
    throw new Error("Não foi possível criar a anamnese.")
  }

  revalidatePath("/dashboard")
  redirect(`/anamnese/${data.id}`)
}

export async function saveAnamnesisData(id: string, data: AnamnesisData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: "Sessão expirada. Faça login novamente." }

  const { error } = await supabase
    .from("anamneses")
    .update({ data, patient_name: getPatientName(data) })
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { error: "Não foi possível salvar a anamnese." }

  revalidatePath("/dashboard")
  return { savedAt: new Date().toISOString() }
}

export async function finalizeAnamnesis(id: string, data: AnamnesisData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: "Sessão expirada. Faça login novamente." }

  const { error } = await supabase
    .from("anamneses")
    .update({ data, patient_name: getPatientName(data), status: "finalized" })
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { error: "Não foi possível finalizar a anamnese." }

  revalidatePath("/dashboard")
  revalidatePath(`/anamnese/${id}`)
  return { savedAt: new Date().toISOString() }
}

export async function reopenAnamnesis(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  await supabase
    .from("anamneses")
    .update({ status: "draft" })
    .eq("id", id)
    .eq("user_id", user.id)

  revalidatePath("/dashboard")
  revalidatePath(`/anamnese/${id}`)
}

export async function duplicateAnamnesis(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: original, error: fetchError } = await supabase
    .from("anamneses")
    .select("data, patient_name")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (fetchError || !original) {
    throw new Error("Anamnese não encontrada.")
  }

  const { data: copy, error: insertError } = await supabase
    .from("anamneses")
    .insert({
      user_id: user.id,
      data: original.data,
      patient_name: original.patient_name,
      status: "draft",
    })
    .select("id")
    .single()

  if (insertError || !copy) {
    throw new Error("Não foi possível duplicar a anamnese.")
  }

  revalidatePath("/dashboard")
  redirect(`/anamnese/${copy.id}`)
}

export async function generateReport(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: "Sessão expirada. Faça login novamente." }

  const { data: anamnesis, error: fetchError } = await supabase
    .from("anamneses")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single<AnamnesisRecord>()

  if (fetchError || !anamnesis) return { error: "Anamnese não encontrada." }

  const { data: profile } = await supabase
    .from("professional_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle<ProfessionalProfile>()

  const generatedAt = new Date()
  const reportText = generateFullReport(anamnesis.data, profile, {
    patientName: anamnesis.patient_name,
    generatedAt,
  })

  const { error } = await supabase
    .from("anamneses")
    .update({ report_text: reportText, report_generated_at: generatedAt.toISOString() })
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { error: "Não foi possível gerar o relatório." }

  revalidatePath(`/anamnese/${id}/relatorio`)
  return { reportText, reportGeneratedAt: generatedAt.toISOString() }
}

export async function saveReportText(id: string, reportText: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: "Sessão expirada. Faça login novamente." }

  const { error } = await supabase
    .from("anamneses")
    .update({ report_text: reportText })
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { error: "Não foi possível salvar o relatório." }

  return { savedAt: new Date().toISOString() }
}

export async function deleteAnamnesis(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  await supabase.from("anamneses").delete().eq("id", id).eq("user_id", user.id)

  revalidatePath("/dashboard")
}
