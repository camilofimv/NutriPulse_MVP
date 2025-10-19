import { FeedItem } from "@/types";
import Link from "next/link";

interface FeedListProps {
  items: FeedItem[];
}

export function FeedList({ items }: FeedListProps) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="flex flex-col gap-2 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-500">
            <span>{item.category}</span>
            <time dateTime={item.publishedAt}>
              {new Date(item.publishedAt).toLocaleDateString()}
            </time>
          </div>
          <h3 className="text-lg font-semibold text-charcoal">{item.title}</h3>
          <p className="text-sm text-slate-600">{item.summary}</p>
          <Link
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-sage hover:text-sky"
          >
            Read article →
          </Link>
        </article>
      ))}
    </div>
  );
}
