import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Categories } from "@/components/categories";
import { Experience } from "@/components/experience";
import { VisitUs } from "@/components/visit-us";
import { InstagramSection } from "@/components/instagram-section";
import { FinalCta } from "@/components/final-cta";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <About />
      <Categories />
      <Experience />
      <VisitUs />
      <InstagramSection />
      <FinalCta />
    </main>
  );
}
