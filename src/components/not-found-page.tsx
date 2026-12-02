import { Button } from "@/components/ui/button";
import { MobileActions } from "@/components/mobile-actions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappHref } from "@/lib/clinic";
import { withBase } from "@/lib/utils";

/** Página exibida quando o endereço não existe (também gera o 404.html do GitHub Pages). */
export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg pb-24 text-ink lg:pb-0">
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-[65ch] px-5 py-14 lg:py-24">
        <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">
          Página não encontrada
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-display">
          Não achamos o que você procurava.
        </h1>
        <p className="mt-6 text-base leading-normal text-ink-soft">
          Pode ser que o endereço tenha mudado ou esteja digitado errado. Volte para
          a página inicial ou fale com a gente pelo WhatsApp.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={withBase("/")}>Ir para a página inicial</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </main>
      <SiteFooter />
      <MobileActions always />
    </div>
  );
}
