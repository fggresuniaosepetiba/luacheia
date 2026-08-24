"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { useStoreCta } from "@/components/store-modal";
import { InstagramIcon } from "@/components/icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const openStoreModal = useStoreCta();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-navy-950/85 shadow-[0_18px_45px_-25px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="#inicio"
          className="group flex items-center gap-3.5"
          aria-label={`${siteConfig.name} — voltar ao início`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="block overflow-hidden rounded-xl shadow-[0_6px_20px_-8px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-[1.04]">
            <Image
              src="/assets/images/logo-2.png"
              alt="Logotipo oficial da Lua Cheia Artigos Religiosos"
              width={44}
              height={44}
              priority
              className="size-11 object-cover"
            />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-lg text-gold-200 transition-colors duration-300 group-hover:text-gold-100">
              Lua Cheia
            </span>
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.32em] text-white/55">
              Artigos Religiosos
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1.5">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-200 hover:text-gold-200 after:absolute after:inset-x-4 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-gold-400/70 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${siteConfig.instagram.handle}`}
            className="hidden size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-gold-300/60 hover:text-gold-300 sm:grid"
          >
            <InstagramIcon />
          </a>
          <button
            type="button"
            onClick={openStoreModal}
            aria-haspopup="dialog"
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-navy-900 shadow-[0_8px_24px_-10px_rgba(216,164,66,0.6)] transition-all duration-300 hover:from-gold-200 hover:to-gold-400 md:inline-flex"
          >
            Nossa Loja
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={`fixed inset-0 top-[4.5rem] z-40 origin-top bg-navy-950/97 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          aria-label="Navegação móvel"
          className="flex h-full flex-col overflow-y-auto px-8 pb-12 pt-10"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navItems.map((item, index) => (
              <li
                key={item.href}
                style={{ transitionDelay: `${80 + index * 60}ms` }}
                className={`border-b border-white/8 transition-all duration-500 ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between py-5 font-display text-2xl text-white/90 transition-colors duration-200 hover:text-gold-300"
                >
                  {item.label}
                  <span className="text-xs font-sans font-semibold uppercase tracking-[0.3em] text-gold-600 opacity-60">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className={`mt-auto pt-10 transition-all delay-500 duration-500 ${
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openStoreModal();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-navy-900 transition-transform duration-200 active:scale-[0.98]"
            >
              Nossa Loja
            </button>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2.5 text-sm font-medium text-white/60 transition-colors hover:text-gold-300"
            >
              <InstagramIcon size={16} />
              {siteConfig.instagram.handle}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
