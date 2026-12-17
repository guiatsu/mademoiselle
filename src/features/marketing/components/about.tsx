import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const professionalImage = "https://media.anonyig.com/get?__sig=rMLxqS9h2EHepCbYEvvFKQ&__expires=1797530697&g=DeFfHc_QxSQH&uri=https%3A%2F%2Fscontent-dfw5-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F588430378_18067910414530007_8512578714493672483_n.jpg%3Fstp%3Ddst-jpg_e35_tt6%26_nc_cat%3D101%26_nc_map%3Durlgen_bucketless%26ig_cache_key%3DMzc3NTkwMTQ0MzUyMjY1MTAyOQ%253D%253D.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTI5MC5zZHIucmVndWxhcl9waG90by5DMy5CMSJ9%26_nc_ohc%3D0KNBHd8n3WkQ7kNvwGwNkXF%26_nc_oc%3DAdp92Jn8JGf1jYgFLDuvCI1NiEMckagMXOrda--XgzNCCyqauHvmmZiIWSnBH_oxFq0%26_nc_zt%3D23%26_nc_ht%3Dscontent-dfw5-1.cdninstagram.com%26_nc_gid%3DSeE_frumHOiuOXv1xQu-KA%26_nc_ss%3D7230f%26_nc_ct%3DFQQlFBUKLDwVCBUCJQQAAAA%26oh%3D00_AQUmGKSZ0F7I14V4vBzgUPXWRlNpDoUwLXeZ6InlB86Qug%26oe%3D6B29BDE9&filename=588430378_18067910414530007_8512578714493672483_n..jpg";

export function About() {
  return (
    <section id="sobre" className="bg-surface py-section-standard">
      <div className="mx-auto grid max-w-site items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="relative order-2 lg:order-1">
          <div className="rounded-4xl bg-champagne-light/35 p-2">
            <div className="overflow-hidden rounded-[10px]">
              <Image
                src={professionalImage}
                sizes="(min-width: 1024px) 500px, 100vw"
                alt="Retrato publicado no perfil da clínica Mademoiselle"
                width={1008}
                height={1264}
                loading="lazy"
                unoptimized
                className="h-[420px] w-full image-zoom object-cover sm:h-[560px]"
              />
            </div>
          </div>
          <p className="mt-5 max-w-sm font-display text-xl leading-snug text-foreground sm:text-2xl">
            Um atendimento que começa pela sua história.
          </p>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="max-w-xl font-display text-3xl leading-tight font-light sm:text-4xl">
            Beleza começa com cuidado.
          </h2>
          <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-muted-foreground">
            Na Mademoiselle, cada atendimento começa entendendo você. Unimos
            conhecimento, tecnologia e uma abordagem cuidadosa para criar
            protocolos personalizados e experiências que respeitam a
            individualidade de cada paciente.
          </p>
          <dl className="mt-10 grid max-w-xl gap-7 border-t border-champagne-light/70 pt-7 sm:grid-cols-2 sm:gap-10">
            <div>
              <dt className="font-display text-xl text-foreground">
                Escuta individual
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Cada escolha parte dos seus objetivos, da sua rotina e da sua
                experiência.
              </dd>
            </div>
            <div>
              <dt className="font-display text-xl text-foreground">
                Cuidado personalizado
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Estética avançada com atenção aos detalhes em cada etapa do
                atendimento.
              </dd>
            </div>
          </dl>
          <a
            href="#contato"
            className="group mt-8 inline-flex min-h-11 items-center gap-2 border-b border-champagne/70 pb-1 text-[0.72rem] tracking-[0.14em] text-foreground uppercase transition-colors duration-200 hover:text-taupe-deep"
          >
            Agende sua avaliação
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
