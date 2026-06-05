import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Problem from "@/components/sections/Problem";
import Services from "@/components/sections/Services";
import Founder from "@/components/sections/Founder";
import JTMOS from "@/components/sections/JTMOS";
import SocialProof from "@/components/sections/SocialProof";
import Pricing from "@/components/sections/Pricing";
import Works from "@/components/sections/Works";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Problem />
      <Services />
      <JTMOS />
      <SocialProof />
      <Pricing />
      <Works />
      <Founder />
      <CTA />
    </main>
  );
}
