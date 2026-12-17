import { siInstagram, siWhatsapp } from "simple-icons/icons";
import { CONTACT } from "@/features/marketing/contact-details";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background py-16">
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg tracking-widest">MADEMOISELLE</p>
            <p className="mt-2 label-eyebrow">Estética Avançada</p>
          </div>
          <div>
            <h2 className="text-sm">Contato e endereço</h2>
            <address className="mt-3 space-y-3 text-sm text-muted-foreground not-italic">
              <a href="#contato" className="block hover:underline">
                {CONTACT.address}
              </a>
              <a href={CONTACT.phoneHref} className="block hover:underline">
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 underline underline-offset-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 fill-current"
                  aria-hidden="true"
                >
                  <path d={siWhatsapp.path} />
                </svg>
                Fale pelo WhatsApp
              </a>
            </address>
            <a
              href={CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 underline underline-offset-4"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-current"
                aria-hidden="true"
              >
                <path d={siInstagram.path} />
              </svg>
              @centro.mademoiselle
            </a>
          </div>
          <div>
            <h2 className="text-sm">Atendimento</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Consulte a disponibilidade de horários pelo WhatsApp.
            </p>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4 transition-colors hover:text-taupe-deep"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-current"
                aria-hidden="true"
              >
                <path d={siWhatsapp.path} />
              </svg>
              Consultar horários
            </a>
          </div>
        </div>
        <div className="my-10 hairline" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Mademoiselle Estética Avançada
        </p>
      </div>
    </footer>
  );
}
