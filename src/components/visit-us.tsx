import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";
import {
  MapPinIcon,
  ClockIcon,
  InstagramIcon,
  ArrowUpRightIcon,
} from "@/components/icons";

export function VisitUs() {
  return (
    <section id="loja" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-800 shadow-[0_50px_100px_-40px_rgba(11,11,32,0.5)]">
            <div
              aria-hidden="true"
              className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-navy-400/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-10 top-10 size-72 rounded-full border border-white/5"
            />

            <div className="relative grid gap-14 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-20 lg:p-16">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-400">
                  Nossa loja física
                </p>
                <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
                  Venha{" "}
                  <em className="italic text-gold-300">nos visitar.</em>
                </h2>
                <p className="mt-6 max-w-md leading-relaxed text-white/65">
                  Um espaço acolhedor no coração do Rio de Janeiro, feito para
                  você escolher com calma, tirar dúvidas e se sentir em casa.
                </p>

                <dl className="mt-9 space-y-3.5">
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-white/20 px-5 py-4 transition-colors duration-300 hover:border-gold-400/45">
                    <dt className="flex shrink-0 items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                      <MapPinIcon size={17} className="text-gold-400" />
                      Endereço
                    </dt>
                    <dd className="text-right">
                      <a
                        href={siteConfig.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Ver Lua Cheia Artigos Religiosos no Google Maps"
                        className="text-sm font-medium italic leading-snug text-white/60 underline-offset-4 transition-colors duration-200 hover:text-gold-300 hover:underline"
                      >
                        {siteConfig.address.full}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div
                  className="mt-3.5 rounded-2xl border border-dashed border-white/20 px-5 py-4 transition-colors duration-300 hover:border-gold-400/45"
                >
                  <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    <ClockIcon size={17} className="text-gold-400" />
                    Horário de funcionamento
                  </p>
                  <ul className="mt-3">
                    {siteConfig.hours.map((item) => (
                      <li
                        key={item.day}
                        className="flex items-center gap-3 py-2"
                      >
                        <span
                          className={`text-sm ${
                            item.closed ? "italic text-white/40" : "text-white/70"
                          }`}
                        >
                          {item.day}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-1 flex-1 border-b border-dotted border-white/15"
                        />
                        <span
                          className={`text-sm font-medium tabular-nums ${
                            item.closed
                              ? "italic text-white/40"
                              : item.highlight
                                ? "text-gold-300"
                                : "italic text-white/80"
                          }`}
                        >
                          {item.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-white/55 underline-offset-4 transition-colors duration-200 hover:text-gold-300 hover:underline"
                >
                  <InstagramIcon size={16} />
                  Prefere combinar antes? Fale com a gente pelo Instagram.
                </a>
              </div>

              <div className="relative mx-auto flex w-full max-w-sm flex-col rounded-[2rem] border border-white/8 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="relative grid size-12 shrink-0 place-items-center"
                  >
                    <span className="ping-ring absolute inset-0 rounded-full border border-gold-400/40" />
                    <span
                      className="ping-ring absolute inset-0 rounded-full border border-gold-400/30"
                      style={{ animationDelay: "1.4s" }}
                    />
                    <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-navy-900 shadow-[0_14px_32px_-12px_rgba(216,164,66,0.55)]">
                      <MapPinIcon size={17} />
                    </span>
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold-300">
                      Onde estamos
                    </p>
                    <p className="mt-1.5 text-sm font-medium italic leading-snug text-white/60">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]">
                  <iframe
                    src={siteConfig.address.mapsEmbedUrl}
                    title="Mapa da localização da Lua Cheia Artigos Religiosos no Google Maps"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-72 w-full border-0 sm:h-80"
                  />
                </div>

                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 self-stretch rounded-full border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:border-gold-300/70 hover:bg-white/5 hover:text-gold-200"
                >
                  Abrir no Google Maps
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
