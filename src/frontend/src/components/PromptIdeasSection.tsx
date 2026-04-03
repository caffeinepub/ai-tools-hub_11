import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface PromptCard {
  id: string;
  emoji: string;
  title: string;
  category: "Photo Enhancement" | "Channel Branding" | "Study Notes";
  prompt: string;
}

const CATEGORY_STYLES: Record<
  PromptCard["category"],
  { bg: string; text: string; border: string }
> = {
  "Photo Enhancement": {
    bg: "oklch(0.97 0.03 60)",
    text: "oklch(0.52 0.18 55)",
    border: "oklch(0.90 0.06 60)",
  },
  "Channel Branding": {
    bg: "oklch(0.96 0.025 290)",
    text: "oklch(0.48 0.18 290)",
    border: "oklch(0.88 0.05 290)",
  },
  "Study Notes": {
    bg: "oklch(0.96 0.03 165)",
    text: "oklch(0.44 0.16 165)",
    border: "oklch(0.88 0.06 165)",
  },
};

const PROMPTS: PromptCard[] = [
  {
    id: "restore-4k",
    emoji: "📸",
    title: "Restore Old Photo to 4K",
    category: "Photo Enhancement",
    prompt:
      "Enhance this old, damaged photograph to 4K resolution. Restore faded colors, remove scratches and noise, sharpen details, and make it look like it was taken with a modern DSLR camera. Keep the original composition intact.",
  },
  {
    id: "gaming-channel-icon",
    emoji: "🎮",
    title: "YouTube Gaming Channel Icon",
    category: "Channel Branding",
    prompt:
      "Create a professional YouTube gaming channel icon for a channel called [Channel Name]. Style: bold, neon-lit, cyberpunk aesthetic with a dark background. Include a fierce mascot or character. 1:1 square format, high contrast.",
  },
  {
    id: "study-notes",
    emoji: "📚",
    title: "Chapter Study Notes Summary",
    category: "Study Notes",
    prompt:
      "I'm studying [Chapter Name] from [Subject]. Summarize the key concepts, create bullet-point notes, highlight the most important formulas or definitions, and give me 5 practice questions with answers.",
  },
  {
    id: "upscale-blurry",
    emoji: "🖼️",
    title: "Upscale Blurry Image to HD",
    category: "Photo Enhancement",
    prompt:
      "Upscale this blurry, low-resolution image to high definition. Increase sharpness, enhance textures, fix noise artifacts, and make every detail crisp and clear while preserving the original subject.",
  },
  {
    id: "twitch-banner",
    emoji: "🎨",
    title: "Twitch Streamer Profile Banner",
    category: "Channel Branding",
    prompt:
      "Design a Twitch streamer profile banner for a [game genre] streamer named [Streamer Name]. Include a sleek logo area, social handles, and a schedule section. Use [color scheme] with a professional gaming aesthetic.",
  },
  {
    id: "flashcards",
    emoji: "📝",
    title: "Flashcard Set from Textbook",
    category: "Study Notes",
    prompt:
      "Convert the following textbook excerpt into 15 concise flashcard pairs (question on front, answer on back). Focus on key terms, dates, processes, and concepts. Format: Q: [question] / A: [answer].",
  },
  {
    id: "colorize-bw",
    emoji: "🌅",
    title: "Colorize Black & White Photo",
    category: "Photo Enhancement",
    prompt:
      "Colorize this black and white photograph realistically. Add natural, historically accurate colors based on the era and setting. Enhance the overall image quality and make it look vibrant and lifelike.",
  },
  {
    id: "yt-thumbnail",
    emoji: "🎬",
    title: "YouTube Thumbnail Prompt",
    category: "Channel Branding",
    prompt:
      "Create a high-CTR YouTube thumbnail for a video titled '[Video Title]'. Include bold text overlay, a shocked/excited face expression, bright contrasting colors (red, yellow, blue), and a clean composition that works at small sizes.",
  },
  {
    id: "chapter-qa",
    emoji: "🧠",
    title: "Chapter Questions — Short & Easy Answers",
    category: "Study Notes",
    prompt:
      "I have questions from [Chapter Name] of [Subject/Book Name]. Answer each question in a short, simple, and easy-to-understand way. Use plain everyday language — avoid difficult words. Keep each answer to 2–4 sentences max. If a concept is hard, use a simple real-life example to explain it. Format: Q: [question] → A: [short, clear answer].",
  },
  {
    id: "study-notes-deep",
    emoji: "✏️",
    title: "Smart Study Notes from Any Topic",
    category: "Study Notes",
    prompt:
      "Act as a student-friendly tutor. Take the topic '[Topic Name]' from [Subject/Class] and create clear, well-organized study notes. Include: 1) A simple introduction in 2-3 sentences, 2) Key points in bullet form, 3) Important terms and their easy definitions, 4) A quick memory tip or mnemonic if possible, 5) A 3-question mini-quiz at the end. Write everything in simple language a student can easily understand and remember.",
  },
];

function CopyButton({ prompt, cardId }: { prompt: string; cardId: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for browsers without clipboard API
      const el = document.createElement("textarea");
      el.value = prompt;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      data-ocid={`prompts.copy.button.${cardId}`}
      className="h-7 px-2.5 text-xs font-medium gap-1 shrink-0 transition-all duration-200"
      style={{
        borderColor: copied ? "oklch(0.44 0.16 165)" : undefined,
        color: copied ? "oklch(0.44 0.16 165)" : undefined,
        background: copied ? "oklch(0.96 0.03 165)" : undefined,
      }}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          Copy
        </>
      )}
    </Button>
  );
}

function PromptCard({
  card,
  index,
}: {
  card: PromptCard;
  index: number;
}) {
  const styles = CATEGORY_STYLES[card.category];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.07,
        ease: "easeOut",
      }}
      className="flex flex-col bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden"
      data-ocid={`prompts.item.${index + 1}`}
    >
      {/* Card header */}
      <div className="p-5 pb-3 flex items-start gap-3">
        <span
          className="text-2xl w-10 h-10 flex items-center justify-center rounded-lg shrink-0"
          style={{
            background: styles.bg,
            border: `1px solid ${styles.border}`,
          }}
        >
          {card.emoji}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
            {card.title}
          </h3>
          <span
            className="inline-block mt-1.5 text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: styles.bg,
              color: styles.text,
              border: `1px solid ${styles.border}`,
            }}
          >
            {card.category}
          </span>
        </div>
      </div>

      {/* Prompt text area */}
      <div className="px-5 pb-5 flex-1 flex flex-col">
        <div
          className="relative flex-1 rounded-lg p-3 mt-1"
          style={{ background: "oklch(0.975 0.004 240)" }}
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Prompt
            </span>
            <CopyButton prompt={card.prompt} cardId={`${index + 1}`} />
          </div>
          <p
            className="text-xs leading-relaxed select-all"
            style={{
              fontFamily: "'JetBrains Mono', 'GeistMono', monospace",
              color: "oklch(0.32 0.015 265)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {card.prompt}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function PromptIdeasSection() {
  return (
    <section
      id="prompt-ideas"
      className="py-14 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.005 265) 0%, oklch(0.975 0.008 240) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.96 0.025 290)",
                color: "oklch(0.48 0.18 290)",
                border: "1px solid oklch(0.88 0.05 290)",
              }}
            >
              ✨ Prompt Library
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground mt-2">
              AI Prompt Ideas to Try Right Now
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
              Copy these prompts into any AI image or text tool for instant
              results. Click{" "}
              <span className="font-semibold text-foreground">Copy</span> to
              grab a prompt and paste it directly.
            </p>
          </motion.div>

          {/* Category legend */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap justify-center gap-2 mt-5"
            data-ocid="prompts.section"
          >
            {(Object.keys(CATEGORY_STYLES) as PromptCard["category"][]).map(
              (cat) => {
                const s = CATEGORY_STYLES[cat];
                return (
                  <span
                    key={cat}
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: s.bg,
                      color: s.text,
                      border: `1px solid ${s.border}`,
                    }}
                  >
                    {cat === "Photo Enhancement"
                      ? "📸 Photo Enhancement"
                      : cat === "Channel Branding"
                        ? "🎬 Channel Branding"
                        : "📚 Study Notes"}
                  </span>
                );
              },
            )}
          </motion.div>
        </div>

        {/* Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="prompts.list"
        >
          {PROMPTS.map((card, i) => (
            <PromptCard key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Bottom tip */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          💡 Replace the{" "}
          <span
            className="font-mono font-semibold"
            style={{ color: "oklch(0.52 0.18 55)" }}
          >
            [bracketed text]
          </span>{" "}
          in each prompt with your own details for best results.
        </motion.p>
      </div>
    </section>
  );
}
