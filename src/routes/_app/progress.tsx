import { createFileRoute } from "@tanstack/react-router";
import { ProgressPage } from "@/cn/features/progress/ProgressPage";

export const Route = createFileRoute("/_app/progress")({
  head: () => ({ meta: [{ title: "My progress · Code Nexus" }, { name: "description", content: "Track progress across your projects." }, { property: "og:title", content: "My progress · Code Nexus" }, { property: "og:description", content: "Track progress across your projects." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ProgressPage,
});
