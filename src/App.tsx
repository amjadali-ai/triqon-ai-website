import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { SiteContentProvider } from "@/lib/contentLoader";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { AutomationWorkflowDemo } from "@/components/AutomationWorkflowDemo";
import { IndustriesUseCases } from "@/components/IndustriesUseCases";
import { Projects } from "@/components/Projects";
import { DevelopmentProcess } from "@/components/DevelopmentProcess";
import { WhyTriqon } from "@/components/WhyTriqon";
import { Team } from "@/components/Team";
import { FaqSection } from "@/components/FaqSection";
import { Contact } from "@/components/Contact";
import { SiteFeedback } from "@/components/SiteFeedback";
import { Footer } from "@/components/Footer";

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState("AI Solutions & Automation");
  const [selectedFocus, setSelectedFocus] = useState("");
  const [selectedFounderId, setSelectedFounderId] = useState("company");

  const handleSelectService = (topic: string, focus?: string) => {
    setSelectedTopic(topic);
    setSelectedFocus(focus ?? "");
  };

  return (
    <MotionConfig reducedMotion="user">
      <SiteContentProvider>
        <div className="min-h-screen flex flex-col bg-ivory text-ink overflow-x-clip">
          <ScrollProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-forest focus:text-ivory focus:text-sm focus:font-semibold focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Services onSelectTopic={handleSelectService} />
            <ServiceExplorer onSelectService={handleSelectService} />
            <AutomationWorkflowDemo onSelectService={handleSelectService} />
            <IndustriesUseCases onSelectService={handleSelectService} />
            <Projects />
            <DevelopmentProcess />
            <WhyTriqon />
            <Team onSelectFounder={setSelectedFounderId} />
            <FaqSection />
            <Contact
              selectedTopic={selectedTopic}
              selectedFocus={selectedFocus}
              selectedFounderId={selectedFounderId}
            />
            <SiteFeedback />
          </main>
          <Footer />
        </div>
      </SiteContentProvider>
    </MotionConfig>
  );
}
