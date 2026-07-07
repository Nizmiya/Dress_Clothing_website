import { Suspense } from "react";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
