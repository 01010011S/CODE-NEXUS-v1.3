import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/cn/Shell";

// Client-only: the demo store lives in this browser, so the server can't know who is signed in.
export const Route = createFileRoute("/_app")({
  ssr: false,
  component: () => <Shell><Outlet /></Shell>,
});
