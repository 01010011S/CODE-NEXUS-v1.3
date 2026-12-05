import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Code Nexus" }, { name: "description", content: "Find hackathons, build teams and track projects." }, { property: "og:title", content: "Code Nexus" }, { property: "og:description", content: "Find hackathons, build teams and track projects." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  beforeLoad: () => { throw redirect({ to: "/home" }); },
});
