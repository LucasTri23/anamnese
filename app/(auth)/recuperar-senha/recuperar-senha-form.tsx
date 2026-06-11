"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requestPasswordReset, type AuthActionState } from "@/lib/actions/auth"

const initialState: AuthActionState = {}

export function RecuperarSenhaForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState)

  if (state.success) {
    return <p className="text-sm text-foreground">{state.success}</p>
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Enviando..." : "Enviar link de redefinição"}
      </Button>
    </form>
  )
}
