import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/server/admin";
import LoginForm from "./LoginForm";
import ThemeToggle from "@/components/ThemeToggle";

export default async function LoginPage() {
  if (await getAdminSession()) redirect("/admin_panel");
  return (
    <main className="relative grid min-h-dvh place-items-center px-4">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <ThemeToggle className="absolute right-4 top-4" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-md bg-fg font-mono text-sm font-semibold text-bg">
            IA
          </div>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-1.5 text-sm text-muted">Restricted area. All attempts are logged and rate-limited.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
