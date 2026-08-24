"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { useStoreCta } from "@/components/store-modal";
import { InstagramIcon } from "@/components/icons";

const year = new Date().getFullYear();

export function Footer() {
  const openStoreModal = useStoreCta();

  return (
    <footer
      id="contato"
      className="border-t border-white/5 bg-navy-950 pb-10 pt-16 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="#inicio"
              className="inline-flex items-center gap-4"
              aria-label={`${siteConfig.name} — voltar ao início`}
            >
              <span className="block overflow-hidden rounded-xl ring-1 ring-white/15">
                <Image
                  src="/assets/images/logo-2.png"
                  alt="Logotipo oficial da Lua Cheia Artigos Religiosos"
                  width={52}
                  height={52}
                  className="size-[52px] object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-xl text-gold-200">
                  Lua Cheia
                </span>
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.32em] text-white/55">
                  Artigos Religiosos
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              Artigos religiosos de matrizes africanas — com tradição, fé e
              respeito em cada detalhe.
            </p>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${siteConfig.instagram.handle}`}
              className="mt-7 inline-grid size-10 place-items-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-gold-400/60 hover:text-gold-300"
            >
              <InstagramIcon />
            </a>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/55 transition-colors duration-200 hover:text-gold-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500">
              Loja
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>
                <button
                  type="button"
                  onClick={openStoreModal}
                  className="cursor-pointer transition-colors duration-200 hover:text-gold-200"
                >
                  Nossa Loja Online
                </button>
              </li>
              <li>
                <a
                  href="#loja"
                  className="transition-colors duration-200 hover:text-gold-200"
                >
                  Loja física
                </a>
              </li>
              <li>{siteConfig.city}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500">
              Contato
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-gold-200"
                >
                  {siteConfig.instagram.handle}
                </a>
              </li>
              <li>{siteConfig.city}</li>
              <li>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver endereço no Google Maps"
                  className="transition-colors duration-200 hover:text-gold-200"
                >
                  {siteConfig.address.full}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 text-xs text-white/35 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="tracking-wide">Feito com respeito à tradição.</p>
        </div>
      </div>
    </footer>
  );
}
