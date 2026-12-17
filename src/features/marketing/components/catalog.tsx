import Image from "next/image";
import { TREATMENTS } from "@/features/marketing/content";

const treatmentImages: Record<string, { src: string; alt: string }> = {
  "Harmonização facial": {
    src: "https://images.unsplash.com/photo-1643684391140-c5056cfd3436?auto=format&fit=crop&w=1200&q=80",
    alt: "Massagem facial realizada durante uma sessão estética",
  },
  "Tratamentos faciais": {
    src: "https://images.unsplash.com/photo-1677682692989-0e54aa104350?auto=format&fit=crop&w=1200&q=80",
    alt: "Aplicação de aparelho em tratamento facial",
  },
  "Tratamentos corporais": {
    src: "https://images.unsplash.com/photo-1731355774353-4131a8e13e55?auto=format&fit=crop&w=1200&q=80",
    alt: "Massagem corporal em atendimento de spa",
  },
  Rejuvenescimento: {
    src: "https://images.unsplash.com/photo-1757689373248-a6cd07328ba5?auto=format&fit=crop&w=1200&q=80",
    alt: "Sessão de cuidado facial com toalha aquecida",
  },
  Bioestimuladores: {
    src: "https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=1200&q=80",
    alt: "Cliente recebendo tratamento facial profissional",
  },
  "Cuidados com a pele": {
    src: "https://images.unsplash.com/photo-1748543669178-efd3de4e64e0?auto=format&fit=crop&w=1200&q=80",
    alt: "Composição de produtos e texturas para cuidados com a pele",
  },
};

const catalogDetails: Record<string, string> = {
  "Harmonização facial":
    "A indicação é definida em consulta, considerando proporções, expressões e o resultado que faz sentido para você.",
  "Tratamentos faciais":
    "A proposta de cuidado é construída a partir da avaliação da pele, da rotina e dos objetivos de cada pessoa.",
  "Tratamentos corporais":
    "As possibilidades são apresentadas com clareza após uma análise individual das necessidades e expectativas.",
  Rejuvenescimento:
    "O acompanhamento prioriza escolhas graduais, com atenção à qualidade da pele e à preservação da sua identidade.",
  Bioestimuladores:
    "A avaliação profissional orienta as possibilidades, o planejamento e os cuidados necessários em cada etapa.",
  "Cuidados com a pele":
    "A orientação combina hábitos possíveis e produtos adequados para apoiar uma rotina consistente em casa.",
};

export function Catalog() {
  return (
    <section
      id="catalogo"
      className="border-t border-border/70 bg-surface py-section-standard"
    >
      <div className="mx-auto max-w-site px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight font-light sm:text-4xl">
            Um catálogo de cuidados feito para a sua história.
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            Conheça as principais possibilidades de atendimento. A definição de
            qualquer protocolo acontece sempre após avaliação profissional.
          </p>
        </div>

        <div className="mt-14">
          {TREATMENTS.map((treatment, index) => {
            const reversed = index % 2 === 1;
            const image = treatmentImages[treatment.name];

            return (
              <article
                key={treatment.name}
                className="grid gap-8 border-t border-border py-10 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-14"
              >
                <div
                  data-reveal="rise"
                  className={reversed ? "lg:order-2" : "lg:order-1"}
                >
                  <h3 className="max-w-lg font-display text-3xl leading-tight font-light text-foreground sm:text-4xl">
                    {treatment.name}
                  </h3>
                  <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                    {treatment.text}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {catalogDetails[treatment.name]}
                  </p>
                  <a
                    href="#contato"
                    className="mt-7 inline-flex min-h-11 items-center border-b border-champagne/70 pb-1 text-[0.72rem] tracking-[0.14em] text-foreground uppercase transition-colors duration-200 hover:text-taupe-deep"
                  >
                    Conversar sobre este cuidado
                  </a>
                </div>

                <figure
                  data-reveal="image"
                  className={reversed ? "lg:order-1" : "lg:order-2"}
                >
                  <div className="relative aspect-[5/4] overflow-hidden rounded-xl">
                    <Image
                      fill
                      src={image?.src ?? treatment.image}
                      alt={image?.alt ?? treatment.alt}
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="h-full w-full image-zoom object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Imagem ilustrativa relacionada a {treatment.name.toLowerCase()}.
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
