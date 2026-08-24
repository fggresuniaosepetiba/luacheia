import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";
import { InstagramIcon } from "@/components/icons";

export function InstagramSection() {
  return (
    <section id="instagram" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-600/10"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-600/8"
      />
      <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="mx-auto mb-8 grid size-16 place-items-center rounded-full border border-gold-600/35 text-gold-600 transition-transform duration-300 hover:scale-105">
            <InstagramIcon size={26} />
          </span>
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-600">
            Instagram
          </p>
          <h2 className="whitespace-nowrap font-display leading-tight text-navy-900 text-[clamp(1.125rem,6vw,3rem)]">
            {siteConfig.instagram.handle}
          </h2>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-navy-900/65">
            Acompanhe novidades, bastidores e o cotidiano da Lua Cheia — direto
            da nossa loja para o seu feed.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-navy-800 px-9 py-4 text-sm font-semibold text-white shadow-[0_16px_38px_-14px_rgba(11,11,32,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-700 hover:shadow-[0_22px_48px_-16px_rgba(11,11,32,0.6)]"
          >
            <InstagramIcon size={17} />
            Conheça nosso Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
