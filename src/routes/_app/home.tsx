import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/cn/features/home/HomePage";

export const Route = createFileRoute("/_app/home")({
  head: () => ({ meta: [{ title: "Home · Code Nexus" }, { name: "description", content: "Discover hackathons that fit your skills." }, { property: "og:title", content: "Home · Code Nexus" }, { property: "og:description", content: "Discover hackathons that fit your skills." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: HomePage,
});
