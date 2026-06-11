import Link from "next/link"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoginForm } from "./login-form"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; erro?: string }>
}) {
  const { redirect, erro } = await searchParams

  return (
    <Card>
      <CardHeader>
        <CardTitle>Entrar</CardTitle>
        <CardDescription>Acesse sua conta para continuar suas anamneses.</CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm
          redirectTo={redirect}
          initialError={erro === "link_invalido" ? "O link utilizado é inválido ou expirou." : undefined}
        />
        <div className="mt-4 flex flex-col items-center gap-2 text-sm text-muted-foreground">
          <p>
            Não tem uma conta?{" "}
            <Link href="/cadastro" className="font-medium text-foreground underline underline-offset-4">
              Cadastre-se
            </Link>
          </p>
          <Link href="/recuperar-senha" className="font-medium text-foreground underline underline-offset-4">
            Esqueci minha senha
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
