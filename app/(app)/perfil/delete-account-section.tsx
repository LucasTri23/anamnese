"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { deleteAccount } from "@/lib/actions/profile"

export function DeleteAccountSection() {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-muted-foreground">
        Esta ação exclui permanentemente sua conta, seu perfil profissional e todas as
        anamneses cadastradas. Não é possível desfazer esta operação.
      </p>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>
          Excluir conta e dados
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir conta permanentemente?</AlertDialogTitle>
            <AlertDialogDescription>
              Todos os seus dados, incluindo perfil profissional e anamneses salvas, serão
              apagados definitivamente. Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <form action={deleteAccount}>
              <AlertDialogAction type="submit" variant="destructive" className="w-full">
                Sim, excluir tudo
              </AlertDialogAction>
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
