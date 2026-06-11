import { redirect } from "next/navigation"

import { AppShell } from "@/components/layout/app-shell"
import { createClient } from "@/lib/supabase/server"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("professional_profiles")
    .select("full_name, specialty")
    .eq("id", user.id)
    .single()

  return (
    <AppShell
      userEmail={user.email ?? ""}
      fullName={profile?.full_name ?? null}
      specialty={profile?.specialty ?? null}
    >
      {children}
    </AppShell>
  )
}
