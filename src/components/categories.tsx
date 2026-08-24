import { Reveal } from "@/components/reveal";
import { categories } from "@/lib/site";
import { categoryIcons, ArrowUpRightIcon } from "@/components/icons";

const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function Categories() {
  return (
    <section
      id="categorias"
      className="relative overflow-hidden bg-navy-800 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-400/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-400/6"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-gold-500/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-400">
            Nosso universo
          </p>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Um catálogo vivo de{" "}
            <em className="italic text-gold-300">fé e tradição</em>
          </h2>
          <p className="mt-6 leading-relaxed text-white/60">
            Da loja física para a sua casa: um universo de produtos que
            acompanha a vivência, os rituais e a devoção de cada pessoa.
          </p>
        </Reveal>

        <ul className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.id];
            return (
              <Reveal
                key={category.id}
                delay={index * 70}
                className={spans[index % spans.length]}
              >
                <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:bg-white/[0.07] hover:shadow-[0_28px_60px_-30px_rgba(0,0,0,0.7)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 size-32 rounded-full bg-gold-400/0 blur-2xl transition-colors duration-500 group-hover:bg-gold-400/12"
                  />
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/8 text-gold-300 transition-transform duration-300 group-hover:scale-110">
                      {Icon ? <Icon /> : null}
                    </span>
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-white/25 transition-colors duration-300 group-hover:text-gold-500/80">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl leading-snug text-white sm:text-[1.35rem]">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    {category.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    Em breve na loja online
                    <ArrowUpRightIcon
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={200}>
          <p className="mt-12 text-center text-sm text-white/40">
            Catálogo completo disponível em breve na nossa loja virtual.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
