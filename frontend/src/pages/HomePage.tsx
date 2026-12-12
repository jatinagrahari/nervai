import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "./home/Hero";
import Problem from "./home/Problem";
import HowItWorks from "./home/HowItWorks";
import Features from "./home/Features";
import TokenSavings from "./home/TokenSavings";
import Faq from "./home/Faq";
import FinalCta from "./home/FinalCta";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#0d0d0f] text-gray-200">
      <style>{`html { scroll-behavior: smooth; }`}</style>
      <Header />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <TokenSavings />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
