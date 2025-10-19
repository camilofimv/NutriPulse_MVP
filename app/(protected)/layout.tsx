"use client";

import { PrimaryNav } from "@/components/PrimaryNav";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { hydrateSessionProfile, signOut } from "@/lib/auth";

export default function ProtectedLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const profile = useUserStore((state) => state.profile);
  const router = useRouter();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;

    const ensureSession = async () => {
      if (profile) {
        setCheckingSession(false);
        return;
      }

      const { user } = await hydrateSessionProfile();

      if (!active) {
        return;
      }

      if (!user) {
        setCheckingSession(false);
        router.replace("/login");
        return;
      }

      setCheckingSession(false);
    };

    ensureSession();

    return () => {
      active = false;
    };
  }, [profile, router]);

  if (checkingSession) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-slate-600">
        Checking your session...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-slate-600">
        Redirecting to login...
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-charcoal">
              Hey {profile.name.split(" ")[0]}, here&apos;s your pulse.
            </h1>
            <p className="text-sm text-slate-600">
              Dietary preference: {profile.dietaryPreference.toUpperCase()}
            </p>
          </div>
          <button
            type="button"
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-charcoal"
            onClick={() => signOut()}
          >
            Sign out
          </button>
        </div>
        <PrimaryNav />
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
