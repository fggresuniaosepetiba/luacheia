import { Reveal } from "@/components/reveal";
import { experiencePillars } from "@/lib/site";

export function Experience() {
  return (
    <section id="experiencia" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-600">
              A experiência da loja
            </p>
            <h2 className="font-display text-4xl leading-tight text-navy-900 sm:text-5xl">
              Um acolhimento que se sente{" "}
              <em className="italic text-gold-600">da porta para dentro.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-navy-900/70">
              Na Lua Cheia, cada visita é mais do que uma compra: é um momento
              de conexão com a fé, com a tradição e com as pessoas.
            </p>
          </Reveal>
        </div>

        <div>
          {experiencePillars.map((pillar, index) => (
            <Reveal key={pillar.number} delay={index * 120}>
              <div
                className={`group grid grid-cols-[auto_1fr] items-start gap-6 py-9 transition-all duration-300 hover:pl-3 sm:gap-9 ${
                  index > 0 ? "border-t border-navy-900/10" : ""
                } ${index === experiencePillars.length - 1 ? "border-b" : ""}`}
              >
                <span className="w-16 font-display text-4xl italic text-gold-600/50 transition-colors duration-300 group-hover:text-gold-600 sm:text-5xl">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-navy-900/65">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
