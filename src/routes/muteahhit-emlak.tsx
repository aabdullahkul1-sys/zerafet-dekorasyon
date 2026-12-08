import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/muteahhit-emlak")({
  beforeLoad: () => {
    throw redirect({ to: "/montaj" });
  },
});
