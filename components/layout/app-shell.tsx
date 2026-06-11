"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Menu, Stethoscope, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { NavUser } from "./nav-user"
import { ThemeToggle } from "./theme-toggle"

const NAV_ITEMS = [
  { href: "/dashboard", label: "Painel", icon: LayoutDashboard },
  { href: "/perfil", label: "Meu perfil", icon: User },
]

export function AppShell({
  children,
  userEmail,
  fullName,
  specialty,
}: {
  children: React.ReactNode
  userEmail: string
  fullName: string | null
  specialty: string | null
}) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-background px-4 print:hidden">
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu" />}
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SheetHeader className="border-b">
              <SheetTitle className="flex items-center gap-2">
                <Stethoscope className="size-5" />
                Anamnese Digital
              </SheetTitle>
            </SheetHeader>
            <NavLinks pathname={pathname} className="p-2" />
          </SheetContent>
        </Sheet>

        <Link href="/dashboard" className="flex items-center gap-2 text-base font-semibold">
          <Stethoscope className="size-5" />
          <span className="hidden sm:inline">Anamnese Digital</span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <NavUser userEmail={userEmail} fullName={fullName} specialty={specialty} />
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden w-56 shrink-0 border-r bg-background lg:block print:hidden">
          <NavLinks pathname={pathname} className="sticky top-14 p-3" />
        </aside>
        <main className="flex-1 p-4 sm:p-6 print:p-0">{children}</main>
      </div>
    </div>
  )
}

function NavLinks({ pathname, className }: { pathname: string; className?: string }) {
  return (
    <nav className={cn("flex flex-col gap-1", className)}>
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
              active && "bg-muted text-foreground"
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
