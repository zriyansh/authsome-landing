import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Specs } from "@/components/Specs";
import { Context } from "@/components/Context";
import { Architecture } from "@/components/Architecture";
import { RunModes } from "@/components/RunModes";
import { CodeSplit } from "@/components/CodeSplit";
import { Features } from "@/components/Features";
import { Providers } from "@/components/Providers";
import { ComparisonTable } from "@/components/ComparisonTable";
import { SecurityPanel } from "@/components/SecurityPanel";
import { FAQ } from "@/components/FAQ";
import { FooterCTA } from "@/components/FooterCTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Specs />
        <Context />
        <Architecture />
        <RunModes />
        <CodeSplit />
        <Features />
        <Providers />
        <ComparisonTable />
        <SecurityPanel />
        <FAQ />
        <FooterCTA />
      </main>
      <Footer />
    </>
  );
}
