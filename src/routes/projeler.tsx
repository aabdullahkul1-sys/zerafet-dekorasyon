import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/projeler")({
  component: ProjectsLayout,
});

function ProjectsLayout() {
  return <Outlet />;
}
