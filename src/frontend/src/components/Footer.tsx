import { Heart } from "lucide-react";
import { SiReddit, SiX, SiYoutube } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const caffeinUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-card border-t border-border">
      {/* Top row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Brand & tagline */}
          <div>
            <div className="font-display font-bold text-base text-foreground">
              ⚡ AI Tools Hub
            </div>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Your trusted guide to AI tools for students and gamers.
            </p>
          </div>

          {/* Nav links */}
          <nav
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Footer navigation"
          >
            {[
              { label: "Categories", href: "#tools" },
              { label: "Reviews", href: "#tools" },
              { label: "About", href: "#" },
              { label: "Contact", href: "#" },
              { label: "Affiliate Disclosure", href: "#disclosure" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-ocid={`footer.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { Icon: SiX, href: "https://x.com", label: "X / Twitter" },
              {
                Icon: SiYoutube,
                href: "https://youtube.com",
                label: "YouTube",
              },
              { Icon: SiReddit, href: "https://reddit.com", label: "Reddit" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Disclosure */}
      <div id="disclosure" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            <strong className="text-foreground">Affiliate Disclosure:</strong>{" "}
            AI Tools Hub participates in affiliate marketing programmes. When
            you click on our links and make a purchase or subscribe, we may earn
            a small commission at no additional cost to you. This helps us keep
            the site free and continue providing unbiased reviews. We only
            recommend tools we genuinely believe in.
          </p>
          <p className="text-xs text-muted-foreground">
            © {year} AI Tools Hub. Built with{" "}
            <Heart className="inline w-3 h-3 text-red-500 fill-red-500" /> using{" "}
            <a
              href={caffeinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
