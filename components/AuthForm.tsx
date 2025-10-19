/* eslint-disable no-console */
"use client";

import { useState } from "react";
import { signInWithEmail, signUpWithEmail } from "@/lib/auth";
import { DietaryPreference } from "@/types";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

const diets: DietaryPreference[] = [
  "balanced",
  "keto",
  "vegan",
  "paleo",
  "other"
];

export function AuthForm({ defaultMode = "login" }: { defaultMode?: Mode }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dietaryPreference, setDietaryPreference] =
    useState<DietaryPreference>("balanced");
  const [status, setStatus] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    setStatusType(null);

    try {
      if (mode === "login") {
        const result = await signInWithEmail(email, password);
        setStatus(result.message ?? "Signed in!");
        setStatusType("success");
      } else {
        const result = await signUpWithEmail(email, password, dietaryPreference);
        setStatus(
          result.message ?? "Account created! Check your email to confirm."
        );
        setStatusType("success");
      }
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      setStatus(
        error instanceof Error ? error.message : "Unable to authenticate."
      );
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-charcoal">
        {mode === "login" ? "Welcome back!" : "Create your NutriPulse account"}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Track your wellness pulse and unlock adaptive nutrition recommendations.
      </p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Password
          <input
            required
            type="password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        {mode === "signup" && (
          <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
            Primary dietary preference
            <select
              value={dietaryPreference}
              onChange={(event) =>
                setDietaryPreference(event.target.value as DietaryPreference)
              }
              className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
            >
              {diets.map((diet) => (
                <option key={diet} value={diet}>
                  {diet.charAt(0).toUpperCase() + diet.slice(1)}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-charcoal px-4 py-3 text-base font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Processing..."
            : mode === "login"
              ? "Log In"
              : "Create Account"}
        </button>
      </form>

      <button
        type="button"
        className="mt-4 text-sm font-medium text-slate-600 underline"
        onClick={() => setMode(mode === "login" ? "signup" : "login")}
      >
        {mode === "login"
          ? "Need an account? Sign up"
          : "Already have an account? Log in"}
      </button>

      {status && (
        <p
          className={`mt-4 rounded-lg px-3 py-2 text-sm ${
            statusType === "error"
              ? "bg-red-100 text-red-700"
              : "bg-sage/30 text-slate-700"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  );
}
