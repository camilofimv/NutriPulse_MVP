"use client";

import { useUserStore } from "@/store/userStore";
import { useState } from "react";
import { updateDietaryPreference } from "@/lib/auth";

const dietOptions = ["balanced", "keto", "vegan", "paleo", "other"] as const;
const notificationOptions = ["daily", "weekly", "off"] as const;

export default function SettingsPage() {
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const [emailDigest, setEmailDigest] = useState<"daily" | "weekly" | "off">(
    "weekly"
  );

  const [updatingDiet, setUpdatingDiet] = useState(false);

  if (!profile) {
    return null;
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-charcoal">Profile</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
            Name
            <input
              type="text"
              value={profile.name}
              onChange={(event) => updateProfile({ name: event.target.value })}
              className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
            Time zone
            <input
              type="text"
              placeholder="e.g. America/Los_Angeles"
              value={profile.timezone ?? ""}
              onChange={(event) =>
                updateProfile({ timezone: event.target.value })
              }
              className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-charcoal">
          Dietary preference
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {dietOptions.map((option) => (
            <button
              key={option}
              type="button"
              disabled={updatingDiet}
              onClick={async () => {
                setUpdatingDiet(true);
                try {
                  await updateDietaryPreference(option);
                } finally {
                  setUpdatingDiet(false);
                }
              }}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                profile.dietaryPreference === option
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-charcoal">
          Notifications
        </h2>
        <p className="text-sm text-slate-600">
          Choose how often we wrap your metrics into an email digest.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {notificationOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setEmailDigest(option)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium capitalize transition ${
                emailDigest === option
                  ? "border-sage bg-sage/40 text-charcoal"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Notification preferences persist once linked to Supabase (see README).
        </p>
      </section>
    </div>
  );
}
