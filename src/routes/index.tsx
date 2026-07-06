import { createFileRoute } from "@tanstack/react-router";
import { usePython } from "../hooks/usePython";

export const Route = createFileRoute("/")({
	component: RouteComponent,
});

function RouteComponent() {
	usePython();

	return <div>Hello "/"!</div>;
}
