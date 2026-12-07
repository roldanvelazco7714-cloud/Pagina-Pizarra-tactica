import { AccessSection } from "./components/AccessSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { ChatbotLauncher } from "./components/ChatbotLauncher";
import { DemoShowcase } from "./components/DemoShowcase";
import { FaqSection } from "./components/FaqSection";
import { FeedbackSection } from "./components/FeedbackSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Navbar } from "./components/Navbar";

export function App() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100">
      <Navbar />

      <main id="contenido-principal">
        <HeroSection />
        <DemoShowcase />
        <BenefitsSection />
        <HowItWorksSection />
        <AccessSection />
        <FeedbackSection />
        <FaqSection />
      </main>

      <Footer />
      <ChatbotLauncher />
    </div>
  );
}
