import { createFileRoute } from "@tanstack/react-router";
import { Tasks } from "@/cn/pages";

export const Route = createFileRoute("/_app/tasks/$id")({
  head: () => ({ meta: [{ title: "Task tracking · Code Nexus" }, { name: "description", content: "Your project task board." }, { property: "og:title", content: "Task tracking · Code Nexus" }, { property: "og:description", content: "Your project task board." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Tasks,
});
