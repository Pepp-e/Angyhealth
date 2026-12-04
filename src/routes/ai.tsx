import { createFileRoute } from "@tanstack/react-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { GlassPanel } from "@/components/GlassPanel";

export const Route = createFileRoute("/ai")({
  head: () => ({
    meta: [
      { title: "Assistente IA — AngyHealth" },
      { name: "description", content: "Terza schermata secondaria dell'app AngyHealth." },
      { property: "og:title", content: "Assistente IA — AngyHealth" },
      { property: "og:description", content: "Terza schermata secondaria dell'app AngyHealth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <ScreenLayout>
      <GlassPanel className="px-6 py-8">
        <h1 className="text-[clamp(1.4rem,6.2vw,1.8rem)] font-semibold tracking-tight text-foreground">Schermata 3</h1>
      </GlassPanel>
    </ScreenLayout>
  ),
});
