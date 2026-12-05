import { createFileRoute } from "@tanstack/react-router";
import { Details } from "@/cn/pages";

export const Route = createFileRoute("/_app/hackathons/$id")({
  head: () => ({ meta: [{ title: "Hackathon details · Code Nexus" }, { name: "description", content: "Details, eligibility and registration links." }, { property: "og:title", content: "Hackathon details · Code Nexus" }, { property: "og:description", content: "Details, eligibility and registration links." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Details,
});
