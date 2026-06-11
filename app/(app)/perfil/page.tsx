import { redirect } from "next/navigation"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import type { ProfessionalProfile } from "@/lib/types"
import { DeleteAccountSection } from "./delete-account-section"
import { ProfileForm } from "./profile-form"

export default async function PerfilPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("professional_profiles")
    .select("*")
    .eq("id", user.id)
    .single<ProfessionalProfile>()

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Meu perfil</h1>
        <p className="text-sm text-muted-foreground">
          Essas informações identificam o profissional responsável nos relatórios e
          anamneses geradas.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados profissionais</CardTitle>
          <CardDescription>E-mail de acesso: {user.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm profile={profile ?? null} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Privacidade e dados</CardTitle>
          <CardDescription>
            Gerencie a exclusão da sua conta e de todos os dados armazenados nesta plataforma.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DeleteAccountSection />
        </CardContent>
      </Card>
    </div>
  )
}
