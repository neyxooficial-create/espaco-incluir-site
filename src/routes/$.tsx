import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/not-found-page";

/**
 * Qualquer endereço que não existe cai aqui. Pré-renderizada como /404 e copiada
 * para dist/client/404.html no postbuild (página de erro do GitHub Pages).
 */
export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Página não encontrada | Espaço Incluir" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFoundPage,
});
