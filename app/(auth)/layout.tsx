import Link from "next/link"
import { Stethoscope } from "lucide-react"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-muted/40 px-4 py-10">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
        <Stethoscope className="size-5" />
        Anamnese Digital
      </Link>
      <div className="w-full max-w-md">{children}</div>
      <p className="max-w-md text-center text-xs text-muted-foreground">
        Esta plataforma é uma ferramenta de apoio à documentação clínica e não substitui o
        julgamento profissional.
      </p>
    </div>
  )
}
