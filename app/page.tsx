import { Benefits } from "@/components/sections/benefits";
import { CTA } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Benefits />
      <Services />
      <Process />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
