import { Badge } from "@/components/ui/badge";
import type { Tool } from "@/data/tools";
import { Check, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { StarRating } from "./StarRating";

interface ToolCardProps {
  tool: Tool;
  index: number;
}

export function ToolCard({ tool, index }: ToolCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className="flex flex-col bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden h-full"
      data-ocid={`tools.item.${index + 1}`}
    >
      {/* Card header */}
      <div className="p-5 pb-4 flex items-start gap-3">
        <div
          className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0"
          style={{
            background: "oklch(0.96 0.01 240)",
            border: "1px solid oklch(0.92 0.006 265)",
          }}
        >
          {tool.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-base text-foreground truncate">
            {tool.name}
          </h3>
          <div className="mt-1">
            <StarRating rating={tool.rating} />
          </div>
        </div>
        <Badge
          variant="secondary"
          className="shrink-0 text-xs px-2 py-0.5 bg-primary/8 text-primary border-0 font-medium"
        >
          {tool.category}
        </Badge>
      </div>

      {/* Description */}
      <div className="px-5 pb-4 flex-1">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {tool.description}
        </p>

        {/* Features */}
        <ul className="mt-4 space-y-1.5">
          {tool.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-xs text-foreground"
            >
              <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="px-5 pb-5 mt-auto">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`tools.get_deal.button.${index + 1}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all"
          style={{
            background: "oklch(0.18 0.012 265)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "oklch(0.52 0.19 265)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "oklch(0.18 0.012 265)";
          }}
        >
          Get Deal <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <p className="text-center text-xs text-muted-foreground mt-2">
          🔗 Affiliate Link
        </p>
      </div>
    </motion.article>
  );
}
