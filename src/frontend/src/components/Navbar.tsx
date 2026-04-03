import { Input } from "@/components/ui/input";
import { Menu, Search, X, Zap } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  search: string;
  onSearchChange: (val: string) => void;
  activeSection: string;
  onNavClick: (section: string) => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "students", label: "For Students" },
  { id: "gamers", label: "For Gamers" },
  { id: "top-picks", label: "Top Picks" },
  { id: "reviews", label: "Reviews" },
];

export function Navbar({
  search,
  onSearchChange,
  activeSection,
  onNavClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-xs"
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand */}
          <button
            type="button"
            className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            onClick={() => onNavClick("home")}
            data-ocid="nav.home.link"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
              <Zap className="w-4 h-4" />
            </span>
            <span className="font-display font-bold text-lg text-foreground hidden sm:block">
              AI Tools Hub
            </span>
          </button>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => onNavClick(link.id)}
                data-ocid={`nav.${link.id}.link`}
                className={[
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  activeSection === link.id
                    ? "text-primary border-b-2 border-primary rounded-none pb-[6px]"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Search */}
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search tools\u2026"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9 w-48 lg:w-60 h-9 text-sm bg-background"
                data-ocid="nav.search_input"
              />
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              data-ocid="nav.menu.toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        {mobileOpen && (
          <div className="md:hidden py-2 border-t border-border">
            <div className="flex flex-col gap-1 pb-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => {
                    onNavClick(link.id);
                    setMobileOpen(false);
                  }}
                  data-ocid={`nav.${link.id}.link`}
                  className={[
                    "text-left px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    activeSection === link.id
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent",
                  ].join(" ")}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="px-3 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search tools\u2026"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-9 w-full h-9 text-sm bg-background"
                  data-ocid="nav.search_input"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
