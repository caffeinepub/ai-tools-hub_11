import { useState } from "react";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { PromptIdeasSection } from "./components/PromptIdeasSection";
import { ToolsSection } from "./components/ToolsSection";

const NAV_TO_TAB: Record<string, string | null> = {
  home: null,
  students: "students",
  gamers: "gamers",
  "top-picks": "students",
  reviews: "students",
};

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeTab, setActiveTab] = useState<"students" | "gamers">("students");
  const [search, setSearch] = useState("");

  function handleNavClick(section: string) {
    setActiveSection(section);
    const tab = NAV_TO_TAB[section];
    if (tab) {
      setActiveTab(tab as "students" | "gamers");
      document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleExplore(tab: string) {
    setActiveTab(tab as "students" | "gamers");
    setActiveSection(tab);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleTabChange(tab: string) {
    setActiveTab(tab as "students" | "gamers");
    setActiveSection(tab);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        activeSection={activeSection}
        onNavClick={handleNavClick}
      />

      <main className="flex-1">
        <HeroSection onExplore={handleExplore} />

        <div className="bg-background">
          <ToolsSection
            activeTab={activeTab}
            onTabChange={handleTabChange}
            search={search}
          />
        </div>

        <PromptIdeasSection />
      </main>

      <Footer />
    </div>
  );
}
