import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "@/cn/pages";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings · Code Nexus" }, { name: "description", content: "Preferences and demo controls." }, { property: "og:title", content: "Settings · Code Nexus" }, { property: "og:description", content: "Preferences and demo controls." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Settings,
});
