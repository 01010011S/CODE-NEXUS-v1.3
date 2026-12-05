import { createFileRoute } from "@tanstack/react-router";
import { Compare } from "@/cn/pages";

export const Route = createFileRoute("/_app/compare")({
  head: () => ({ meta: [{ title: "Compare hackathons · Code Nexus" }, { name: "description", content: "Compare up to four hackathons side by side." }, { property: "og:title", content: "Compare hackathons · Code Nexus" }, { property: "og:description", content: "Compare up to four hackathons side by side." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Compare,
});
