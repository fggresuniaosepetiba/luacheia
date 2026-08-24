import { Reveal } from "@/components/reveal";
import { StoreCtaButton } from "@/components/store-modal";

const stars = [
  { top: "18%", left: "12%", size: 3, delay: "0s", duration: "5s" },
  { top: "30%", left: "82%", size: 2, delay: "1.2s", duration: "6s" },
  { top: "62%", left: "8%", size: 2, delay: "2s", duration: "7s" },
  { top: "72%", left: "90%", size: 3, delay: "0.6s", duration: "5.5s" },
  { top: "12%", left: "55%", size: 2, delay: "1.8s", duration: "6.5s" },
  { top: "48%", left: "68%", size: 2, delay: "3s", duration: "7.5s" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-900"
      aria-label="Apresentação da Lua Cheia Artigos Religiosos"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-gold-500/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-52 -left-40 h-[34rem] w-[34rem] rounded-full bg-navy-400/25 blur-[100px]"
      />
      <div aria-hidden="true">
        {stars.map((star, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-gold-200"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animation: `twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="animate-float-slow absolute right-[4%] top-[16%] hidden lg:block"
      >
        <svg
          viewBox="0 0 512 512"
          className="size-72 drop-shadow-[0_0_80px_rgba(229,188,95,0.18)] xl:size-[22rem] xl:drop-shadow-[0_0_100px_rgba(229,188,95,0.22)]"
        >
          <defs>
            <radialGradient id="lc-lua-base" cx="36%" cy="32%" r="78%">
              <stop offset="0%" stopColor="#fdf7e0" />
              <stop offset="38%" stopColor="#f7e6b6" />
              <stop offset="70%" stopColor="#eac873" />
              <stop offset="100%" stopColor="#c79a45" />
            </radialGradient>
            <radialGradient id="lc-lua-sombra" cx="36%" cy="32%" r="82%">
              <stop offset="62%" stopColor="#7a541c" stopOpacity="0" />
              <stop offset="88%" stopColor="#7a541c" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#604012" stopOpacity="0.4" />
            </radialGradient>
            <filter id="lc-lua-mares">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <filter id="lc-lua-grao" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.9"
                numOctaves="4"
                seed="11"
                stitchTiles="stitch"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.9 0.9 0.9 0 -1.05"
              />
            </filter>
            <filter id="lc-lua-manchas" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.028 0.04"
                numOctaves="3"
                seed="4"
                stitchTiles="stitch"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.75 0.75 0.75 0 -0.72"
              />
            </filter>
            <clipPath id="lc-lua-recorte">
              <circle cx="256" cy="256" r="248" />
            </clipPath>
          </defs>
          <g clipPath="url(#lc-lua-recorte)">
            <circle cx="256" cy="256" r="250" fill="url(#lc-lua-base)" />
            <rect
              width="512"
              height="512"
              filter="url(#lc-lua-manchas)"
              opacity="0.14"
              style={{ mixBlendMode: "multiply" }}
            />
            <g filter="url(#lc-lua-mares)" fill="#7c5a26" opacity="0.15">
              <ellipse cx="205" cy="180" rx="58" ry="44" />
              <ellipse
                cx="300"
                cy="240"
                rx="46"
                ry="34"
                transform="rotate(-18 300 240)"
              />
              <ellipse cx="190" cy="300" rx="40" ry="30" />
              <ellipse cx="330" cy="150" rx="30" ry="22" />
              <ellipse cx="260" cy="350" rx="52" ry="30" />
            </g>
            <rect
              width="512"
              height="512"
              filter="url(#lc-lua-grao)"
              opacity="0.45"
              style={{ mixBlendMode: "multiply" }}
            />
            <circle cx="256" cy="256" r="250" fill="url(#lc-lua-sombra)" />
          </g>
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-36 sm:px-8 md:pb-32">
        <Reveal>
          <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold-400/25 bg-white/[0.03] py-1.5 pl-2 pr-5 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-300 backdrop-blur-sm">
            <span className="rounded-full bg-gold-400/15 px-3 py-1 text-gold-200">
              RJ
            </span>
            Artigos religiosos de matrizes africanas
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            Tradição,{" "}
            <em className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-300 bg-clip-text not-italic text-transparent">
              fé e respeito
            </em>{" "}
            em cada detalhe.
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/65">
            Artigos religiosos para quem vive a fé, a ancestralidade e as
            tradições — com curadoria cuidadosa e acolhimento de verdade.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
            <StoreCtaButton variant="gold">Conheça nossa loja</StoreCtaButton>
            <StoreCtaButton variant="outlineLight">
              Conheça a Lua Cheia
            </StoreCtaButton>
          </div>
        </Reveal>

        <Reveal delay={480}>
          <div className="mt-20 flex items-center gap-5 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-white/35">
            <span>Fé</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-gold-500/70" />
            <span>Tradição</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-gold-500/70" />
            <span>Ancestralidade</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
