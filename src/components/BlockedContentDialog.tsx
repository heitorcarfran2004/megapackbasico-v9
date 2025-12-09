'use client';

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
} from "@/components/ui/alert-dialog";
import { X } from "lucide-react";
import Link from "next/link";

interface BlockedContentDialogProps {
  children: React.ReactNode;
}

export function BlockedContentDialog({ children }: BlockedContentDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-headline text-2xl text-primary">
            Aviso de BLOQUEADO
          </AlertDialogTitle>
          <AlertDialogDescription className="space-y-4 pt-4 text-base text-foreground">
            <div>Seu Acesso não inclui esse Conteúdo.</div>
            <div>
              Quer desbloquear toda área de Membros e Acessar todos conteúdos?
            </div>
            <div className="font-bold">Desbloqueie pelo botão abaixo!</div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col gap-2 pt-4">
            <Link href="https://www.ggcheckout.com/checkout/v2/FAUv4hwF6I4ts8lHh3OF" passHref target="_blank" rel="noopener noreferrer" className="w-full">
                <AlertDialogAction className="w-full text-lg h-12">
                ADQUIRIR ACESSO COMPLETO
                </AlertDialogAction>
            </Link>
        </AlertDialogFooter>
        <AlertDialogCancel className="absolute right-4 top-4 rounded-sm p-2 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-4 w-4" />
          <span className="sr-only">Fechar</span>
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}
