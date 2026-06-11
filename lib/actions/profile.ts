"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"

export interface ProfileActionState {
  error?: string
  success?: string
}

export async function updateProfile(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim()
  const professionalRegistration = String(formData.get("professionalRegistration") ?? "").trim()
  const specialty = String(formData.get("specialty") ?? "").trim()
  const institution = String(formData.get("institution") ?? "").trim()
  const signatureText = String(formData.get("signatureText") ?? "").trim()
  const consent = formData.get("consent") === "on"

  if (!fullName) return { error: "Informe seu nome completo." }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: existing } = await supabase
    .from("professional_profiles")
    .select("consent_accepted_at")
    .eq("id", user.id)
    .single()

  const { error } = await supabase
    .from("professional_profiles")
    .update({
      full_name: fullName,
      professional_registration: professionalRegistration || null,
      specialty: specialty || null,
      institution: institution || null,
      signature_text: signatureText || null,
      consent_accepted_at: existing?.consent_accepted_at ?? (consent ? new Date().toISOString() : null),
    })
    .eq("id", user.id)

  if (error) {
    return { error: "Não foi possível salvar o perfil. Tente novamente." }
  }

  revalidatePath("/perfil")
  revalidatePath("/", "layout")
  return { success: "Perfil atualizado com sucesso." }
}

export async function deleteAccount() {
  const supabase = await createClient()
  await supabase.rpc("delete_my_account")
  await supabase.auth.signOut()
  redirect("/login")
}
