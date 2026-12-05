import { createFileRoute } from "@tanstack/react-router";
import { Teams } from "@/cn/pages";

export const Route = createFileRoute("/_app/teams")({
  head: () => ({ meta: [{ title: "Teams · Code Nexus" }, { name: "description", content: "Find teammates and manage project teams." }, { property: "og:title", content: "Teams · Code Nexus" }, { property: "og:description", content: "Find teammates and manage project teams." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Teams,
});
