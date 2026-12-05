import { createFileRoute } from "@tanstack/react-router";
import { Saved } from "@/cn/pages";

export const Route = createFileRoute("/_app/saved")({
  head: () => ({ meta: [{ title: "Saved hackathons · Code Nexus" }, { name: "description", content: "Your saved hackathon opportunities." }, { property: "og:title", content: "Saved hackathons · Code Nexus" }, { property: "og:description", content: "Your saved hackathon opportunities." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Saved,
});
