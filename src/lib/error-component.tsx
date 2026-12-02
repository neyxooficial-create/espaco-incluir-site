import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { withBase } from "@/lib/utils";

export function AppErrorComponent(_props: ErrorComponentProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-ink">
      <span className="text-accent" aria-hidden="true">
        <TriangleAlert className="size-10" strokeWidth={1.75} />
      </span>
      <h1 className="font-display text-2xl tracking-display">Algo deu errado por aqui.</h1>
      <p className="max-w-md text-base leading-normal text-ink-soft">
        Tente recarregar a página. Se o problema continuar, volte para o{" "}
        <a href={withBase("/")} className="font-medium text-accent underline underline-offset-4">
          início
        </a>
        .
      </p>
    </main>
  );
}
