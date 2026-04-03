import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onExplore: (tab: string) => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.15 0.06 240) 0%, oklch(0.22 0.09 240) 60%, oklch(0.19 0.08 250) 100%)",
        minHeight: "520px",
      }}
    >
      {/* Decorative background image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(/assets/generated/hero-bg.dim_1920x600.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, oklch(0.12 0.05 240) 100%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-sm font-medium"
            style={{
              background: "oklch(1 0 0 / 10%)",
              color: "oklch(0.9 0.05 60)",
              border: "1px solid oklch(1 0 0 / 15%)",
            }}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            Trusted by 50,000+ students &amp; gamers
          </div>

          <h1
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5"
            style={{ color: "oklch(0.98 0 0)" }}
          >
            Discover the Best
            <span style={{ color: "oklch(0.72 0.18 230)" }}> AI Tools</span>
            <br className="hidden sm:block" /> for Students &amp; Gamers
          </h1>

          <p
            className="text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{ color: "oklch(0.78 0.02 240)" }}
          >
            Hand-picked AI tools that actually make a difference &mdash;
            boosting grades, sharper aim, and smarter play. Every link is
            vetted. Every deal is real.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => onExplore("students")}
              data-ocid="hero.students.primary_button"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white text-sm transition-all"
              style={{
                background: "oklch(0.52 0.19 265)",
                boxShadow: "0 4px 20px oklch(0.52 0.19 265 / 40%)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.48 0.20 265)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.52 0.19 265)";
              }}
            >
              Browse Student Tools <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onExplore("gamers")}
              data-ocid="hero.gamers.secondary_button"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all"
              style={{
                border: "1.5px solid oklch(1 0 0 / 30%)",
                color: "oklch(0.96 0 0)",
                background: "oklch(1 0 0 / 8%)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(1 0 0 / 14%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(1 0 0 / 8%)";
              }}
            >
              Browse Gamer Tools <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="mt-14 flex flex-wrap justify-center gap-8"
        >
          {[
            { value: "14+", label: "Vetted AI Tools" },
            { value: "100%", label: "Free to Browse" },
            { value: "2", label: "Categories" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-display font-bold text-2xl"
                style={{ color: "oklch(0.98 0 0)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.65 0.02 240)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
