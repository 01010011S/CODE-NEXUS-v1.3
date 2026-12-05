import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/cn/pages";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in · Code Nexus" }, { name: "description", content: "Sign in to your Code Nexus workspace." }, { property: "og:title", content: "Sign in · Code Nexus" }, { property: "og:description", content: "Sign in to your Code Nexus workspace." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  ssr: false,
  component: Login,
});
