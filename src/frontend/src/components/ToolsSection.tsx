import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tools } from "@/data/tools";
import { SearchX } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { ToolCard } from "./ToolCard";

interface ToolsSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  search: string;
}

export function ToolsSection({
  activeTab,
  onTabChange,
  search,
}: ToolsSectionProps) {
  const studentTools = useMemo(() => {
    const base = tools.filter((t) => t.type === "students");
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [search]);

  const gamerTools = useMemo(() => {
    const base = tools.filter((t) => t.type === "gamers");
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <section id="tools" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display font-extrabold text-2xl sm:text-3xl text-foreground"
        >
          Explore Top AI Tools
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto"
        >
          All tools are independently reviewed. We earn a small commission when
          you purchase via our links — at no extra cost to you.
        </motion.p>
      </div>

      <Tabs value={activeTab} onValueChange={onTabChange}>
        <div className="flex justify-center mb-8">
          <TabsList className="grid grid-cols-2 w-64 bg-secondary rounded-lg p-1">
            <TabsTrigger
              value="students"
              id="students"
              data-ocid="tools.students.tab"
              className="text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-xs"
            >
              🎓 For Students
            </TabsTrigger>
            <TabsTrigger
              value="gamers"
              id="gamers"
              data-ocid="tools.gamers.tab"
              className="text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-xs"
            >
              🎮 For Gamers
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="students">
          {studentTools.length === 0 ? (
            <EmptyState query={search} />
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="tools.students.list"
            >
              {studentTools.map((tool, i) => (
                <ToolCard key={tool.id} tool={tool} index={i} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="gamers">
          {gamerTools.length === 0 ? (
            <EmptyState query={search} />
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="tools.gamers.list"
            >
              {gamerTools.map((tool, i) => (
                <ToolCard key={tool.id} tool={tool} index={i} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="tools.empty_state"
    >
      <SearchX className="w-10 h-10 text-muted-foreground mb-3" />
      <p className="font-semibold text-foreground">
        No tools match &ldquo;{query}&rdquo;
      </p>
      <p className="text-sm text-muted-foreground mt-1">
        Try a different keyword or clear the search.
      </p>
    </div>
  );
}
