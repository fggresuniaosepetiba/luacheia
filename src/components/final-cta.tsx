"use client";

import { siteConfig } from "@/lib/site";
import { StoreCtaButton } from "@/components/store-modal";
import { InstagramIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export function FinalCta() {
  return (
    <section
      id="cta-final"
      className="relative overflow-hidden bg-navy-900 py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-full h-[30rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow absolute -left-16 bottom-8 hidden md:block"
      >
        <div className="size-44 rounded-full shadow-[-30px_24px_0_-6px_rgba(229,188,95,0.22)]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Encontre aquilo que faz parte{" "}
            <em className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-300 bg-clip-text italic text-transparent">
              da sua fé.
            </em>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-white/60">
            Em breve, também online. Por hoje, esperamos por você na nossa loja
            no Rio de Janeiro.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <StoreCtaButton variant="gold">Conheça nossa loja</StoreCtaButton>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:border-gold-300/70 hover:bg-white/5 hover:text-gold-200"
            >
              <InstagramIcon size={16} />
              Seguir no Instagram
            </a>
          </div>
        </Reveal>

        <a
          href="#contato"
          aria-label="Ir para a seção de contato"
          className="mx-auto mt-16 hidden w-fit flex-col items-center gap-2.5 text-white/45 transition-colors duration-300 hover:text-gold-300 md:flex"
        >
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.35em]">
            Descubra
          </span>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-scroll-cue"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
