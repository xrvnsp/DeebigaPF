import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { InternshipSection } from "./components/InternshipSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationSection } from "./components/EducationSection";
import { PublicationAndStrengths } from "./components/PublicationAndStrengths";
import { ContactFooter } from "./components/ContactFooter";
import { ClickSpark } from "./components/reactbits/ClickSpark";

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(`${label} copied to clipboard`);
    } catch {
      setToastMessage(`${label}: ${text}`);
    }
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <ClickSpark sparkColor="#0f766e" sparkCount={8} sparkRadius={22}>
      <div>
        <Navbar />
        <main>
          <HeroSection onCopy={handleCopy} />
          <InternshipSection />
          <SkillsSection />
          <EducationSection />
          <PublicationAndStrengths onCopy={handleCopy} />
        </main>
        <ContactFooter onCopy={handleCopy} />

        {toastMessage && (
          <div className="toast-banner no-print" role="status" aria-live="polite">
            <Check size={16} color="#2dd4bf" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </ClickSpark>
  );
}

export default App;
