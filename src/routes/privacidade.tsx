import { createFileRoute } from "@tanstack/react-router";
import { MobileActions } from "@/components/mobile-actions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { clinic } from "@/lib/clinic";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | Espaço Incluir" },
      {
        name: "description",
        content:
          "Como o Espaço Incluir trata dados no site, em conformidade com a LGPD.",
      },
      { property: "og:title", content: "Política de Privacidade | Espaço Incluir" },
      {
        property: "og:description",
        content: "Como o Espaço Incluir trata dados no site, em conformidade com a LGPD.",
      },
    ],
    links: [{ rel: "canonical", href: "https://oespacoincluir.com.br/privacidade" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-bg pb-24 text-ink lg:pb-0">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
      >
        Ir para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-[65ch] px-5 py-14 lg:py-24">
        <h1 className="font-display text-4xl tracking-display">Política de Privacidade</h1>
        <div className="mt-6 space-y-4 text-base leading-normal text-ink-soft">
          <p>
            O Espaço Incluir respeita a sua privacidade e segue a Lei Geral de
            Proteção de Dados (Lei 13.709/2018).
          </p>
          <p>
            Este site não tem cadastro e não guarda dados pessoais. O formulário de
            agendamento só monta uma mensagem, no seu próprio navegador, e abre essa
            mensagem no WhatsApp. Ela só é enviada se você confirmar no aplicativo, e
            a conversa passa a seguir as regras do WhatsApp. Pedimos que você não
            coloque diagnósticos nem dados de saúde no formulário.
          </p>
          <p>
            O mapa vem do Google Maps e o tradutor de Libras vem do VLibras, do
            Governo Federal. São serviços de terceiros, com políticas próprias. Este
            site não usa cookies de publicidade.
          </p>
          <p>
            Se tiver qualquer dúvida sobre os seus dados, fale com a gente pelo
            WhatsApp {clinic.whatsapp.display} ou venha até a clínica, na{" "}
            {clinic.address.street}, {clinic.address.neighborhood},{" "}
            {clinic.address.city}, {clinic.address.state}.
          </p>
        </div>
      </main>
      <SiteFooter />
      <MobileActions always />
    </div>
  );
}
