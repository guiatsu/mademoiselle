import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1745327883290-1e9c6447b938?auto=format&fit=crop&w=1800&q=85";

export function Hero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden border-b border-border/70 bg-background"
    >
      <div className="mx-auto grid max-w-[90rem] lg:min-h-[min(48rem,calc(100svh-5rem))] lg:grid-cols-[0.88fr_1.12fr]">
        <div
          data-reveal="rise"
          className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-20 xl:px-16"
        >
          <h1 className="max-w-[12ch] font-display text-[clamp(3.25rem,6.4vw,6rem)] leading-[0.94] font-light tracking-[-0.025em] text-foreground">
            Cuidado, tecnologia e beleza{" "}
            <span className="italic text-taupe-deep">em harmonia.</span>
          </h1>
          <p className="mt-7 max-w-lg text-[0.98rem] leading-relaxed text-muted-foreground">
            Tratamentos estéticos personalizados para valorizar sua beleza com
            naturalidade, cuidado e atenção aos detalhes.
          </p>
          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#contato"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3.5 text-center text-[0.76rem] tracking-[0.12em] text-primary-foreground transition-[background-color,transform] duration-200 ease-out hover:bg-primary/90 active:scale-[0.98]"
            >
              Agendar avaliação
            </a>
            <a
              href="#tratamentos"
              className="group inline-flex min-h-11 items-center gap-2 text-[0.76rem] tracking-[0.1em] text-foreground transition-colors hover:text-taupe-deep"
            >
              Conhecer tratamentos
              <ArrowDownRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div
          data-reveal="image"
          className="relative min-h-[420px] sm:min-h-[540px] lg:min-h-full"
        >
          <Image
            src={heroImage}
            preload
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            alt="Sala de atendimento em spa preparada para uma sessão"
            className="object-cover object-[58%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-[22%] bg-gradient-to-r from-background to-transparent lg:block"
          />
        </div>
      </div>
    </section>
  );
}
