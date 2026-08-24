import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { siteConfig, values } from "@/lib/site";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute -left-32 top-24 h-96 w-96 rounded-full border border-gold-600/10"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-600">
              Sobre a Lua Cheia
            </p>
            <h2 className="font-display text-4xl leading-tight text-navy-900 sm:text-5xl">
              Mais do que artigos religiosos,{" "}
              <em className="italic text-gold-600">
                um espaço de fé.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-7 max-w-xl leading-relaxed text-navy-900/70">
              A Lua Cheia é uma loja do Rio de Janeiro dedicada a artigos das
              religiões de matrizes africanas. Nossa seleção é guiada pelo
              respeito às tradições e pelo cuidado com aquilo que cada símbolo
              representa.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-navy-900/70">
              Cada peça carrega história, ancestralidade e devoção. Por isso,
              tratamos cada detalhe — do atendimento à escolha dos produtos —
              com a seriedade que a sua fé merece.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <ul className="mt-9 flex flex-wrap gap-2.5" aria-label="Nossos valores">
              {values.map((value) => (
                <li
                  key={value}
                  className="rounded-full border border-navy-900/15 px-4.5 py-1.5 text-sm font-medium text-navy-900/75 transition-all duration-300 hover:border-gold-600 hover:bg-gold-400/10 hover:text-gold-700"
                >
                  {value}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 size-32 rounded-full border border-gold-600/25 sm:-right-8 sm:size-44"
            />
            <figure className="relative rounded-[2rem] bg-white p-8 shadow-[0_35px_80px_-35px_rgba(11,11,32,0.28)] ring-1 ring-navy-900/5 sm:p-12">
              <Image
                src="/assets/images/logo-1.png"
                alt="Logotipo oficial horizontal da Lua Cheia Artigos Religiosos"
                width={1881}
                height={836}
                sizes="(min-width: 1024px) 40rem, 90vw"
                className="h-auto w-full object-contain"
              />
              <figcaption className="mt-6 border-t border-sand pt-5 text-center text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-navy-900/40">
                {siteConfig.city}
              </figcaption>
            </figure>
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -z-10 size-40 rounded-full bg-gold-400/20 blur-2xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
