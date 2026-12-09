import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/hizmetler")({
  component: ServicesLayout,
});

function ServicesLayout() {
  return <Outlet />;
}
