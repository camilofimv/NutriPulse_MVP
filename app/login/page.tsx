"use client";

import { AuthForm } from "@/components/AuthForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10">
      <div className="text-center">
        <Link
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500"
        >
          NutriPulse
        </Link>
      </div>
      <AuthForm defaultMode="login" />
    </div>
  );
}
