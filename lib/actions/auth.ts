"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

import { createClient } from "@/lib/supabase/server"

export interface AuthActionState {
  error?: string
  success?: string
}

export async function login(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim()
  const password = String(formData.get("password") ?? "")
  const redirectTo = String(formData.get("redirect") ?? "/dashboard")

  if (!email || !password) {
    return { error: "Informe e-mail e senha." }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: "E-mail ou senha inválidos." }
  }

  redirect(redirectTo.startsWith("/") ? redirectTo : "/dashboard")
}

export async function signUp(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const password = String(formData.get("password") ?? "")
  const confirmPassword = String(formData.get("confirmPassword") ?? "")
  const consent = formData.get("consent") === "on"

  if (!fullName) return { error: "Informe seu nome completo." }
  if (!email) return { error: "Informe um e-mail válido." }
  if (password.length < 8) return { error: "A senha deve ter pelo menos 8 caracteres." }
  if (password !== confirmPassword) return { error: "As senhas não coincidem." }
  if (!consent) return { error: "É necessário aceitar os Termos de Uso e a Política de Privacidade." }

  const supabase = await createClient()
  const origin = (await headers()).get("origin")

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${origin}/auth/confirm?next=/dashboard`,
    },
  })

  if (error) {
    if (error.message.toLowerCase().includes("already registered")) {
      return { error: "Este e-mail já está cadastrado." }
    }
    return { error: "Não foi possível concluir o cadastro. Tente novamente." }
  }

  if (data.user && !data.session) {
    return {
      success: "Cadastro realizado! Verifique seu e-mail para confirmar a conta antes de entrar.",
    }
  }

  redirect("/dashboard")
}

export async function requestPasswordReset(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim()

  if (!email) {
    return { error: "Informe seu e-mail." }
  }

  const supabase = await createClient()
  const origin = (await headers()).get("origin")

  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/redefinir-senha`,
  })

  return {
    success: "Se o e-mail informado estiver cadastrado, você receberá um link para redefinir sua senha.",
  }
}

export async function updatePassword(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const password = String(formData.get("password") ?? "")
  const confirmPassword = String(formData.get("confirmPassword") ?? "")

  if (password.length < 8) return { error: "A senha deve ter pelo menos 8 caracteres." }
  if (password !== confirmPassword) return { error: "As senhas não coincidem." }

  const supabase = await createClient()
  const { error } = await supabase.auth.updateUser({ password })

  if (error) {
    return { error: "Não foi possível atualizar a senha. Solicite um novo link de redefinição." }
  }

  redirect("/dashboard")
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/login")
}
