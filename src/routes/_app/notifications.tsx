import { createFileRoute } from "@tanstack/react-router";
import { Notifications } from "@/cn/pages";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications · Code Nexus" }, { name: "description", content: "Your latest updates." }, { property: "og:title", content: "Notifications · Code Nexus" }, { property: "og:description", content: "Your latest updates." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Notifications,
});
