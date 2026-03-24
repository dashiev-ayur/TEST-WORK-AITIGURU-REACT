import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "@/widgets";

export const Route = createFileRoute("/auth")({
  component: Auth,
});

function Auth() {
  return (
    <div className="bg-[#F5F5F5] flex min-h-screen w-full items-center justify-center">
      <LoginForm />
    </div>
  );
}
