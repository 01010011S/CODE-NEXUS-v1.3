import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/cn/features/profile/ProfilePage";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "My profile · Code Nexus" }, { name: "description", content: "Your student developer portfolio." }, { property: "og:title", content: "My profile · Code Nexus" }, { property: "og:description", content: "Your student developer portfolio." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ProfilePage,
});
