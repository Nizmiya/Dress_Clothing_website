import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
