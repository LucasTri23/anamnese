"use client"

import Link from "next/link"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile, type ProfileActionState } from "@/lib/actions/profile"
import type { ProfessionalProfile } from "@/lib/types"

const initialState: ProfileActionState = {}

export function ProfileForm({ profile }: { profile: ProfessionalProfile | null }) {
  const [state, formAction, pending] = useActionState(updateProfile, initialState)

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="fullName">Nome completo</Label>
        <Input id="fullName" name="fullName" defaultValue={profile?.full_name ?? ""} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="professionalRegistration">Registro profissional</Label>
          <Input
            id="professionalRegistration"
            name="professionalRegistration"
            placeholder="Ex.: CRM 12345-SP"
            defaultValue={profile?.professional_registration ?? ""}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="specialty">Especialidade</Label>
          <Input id="specialty" name="specialty" defaultValue={profile?.specialty ?? ""} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="institution">Instituição</Label>
        <Input id="institution" name="institution" defaultValue={profile?.institution ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="signatureText">Assinatura (texto exibido nos relatórios)</Label>
        <Textarea
          id="signatureText"
          name="signatureText"
          rows={2}
          placeholder="Ex.: Dr. Fulano de Tal — CRM 12345-SP"
          defaultValue={profile?.signature_text ?? ""}
        />
      </div>

      {!profile?.consent_accepted_at && (
        <label className="flex items-start gap-2 text-sm font-normal">
          <Checkbox name="consent" required className="mt-0.5" />
          <span>
            Li e aceito os{" "}
            <Link href="/termos" target="_blank" className="underline underline-offset-4">
              Termos de Uso
            </Link>{" "}
            e a{" "}
            <Link href="/privacidade" target="_blank" className="underline underline-offset-4">
              Política de Privacidade
            </Link>
            .
          </span>
        </label>
      )}

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-600 dark:text-emerald-400">{state.success}</p>}

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Salvando..." : "Salvar alterações"}
      </Button>
    </form>
  )
}
