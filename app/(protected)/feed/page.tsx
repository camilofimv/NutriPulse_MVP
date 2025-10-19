"use client";

import { FeedList } from "@/components/FeedList";
import { curatedFeed } from "@/lib/mockData";

export default function FeedPage() {
  return (
    <div className="grid gap-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-charcoal">Wellness feed</h2>
        <p className="text-sm text-slate-600">
          Curated articles to keep you inspired. Connect RSS sources in Supabase
          to auto-refresh this list.
        </p>
      </section>

      <FeedList items={curatedFeed} />
    </div>
  );
}
