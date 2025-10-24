"use client";

import { useMemo, useState } from "react";
import { PostCard } from "@/components/PostCard";
import { generateDailyPost, generateUpcomingDays } from "@/lib/generator";

function formatDate(date: Date) {
  return date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

export default function Page() {
  const [offset, setOffset] = useState(0);

  const currentDate = useMemo(() => {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    const viewDate = new Date(base);
    viewDate.setDate(viewDate.getDate() + offset);
    return viewDate;
  }, [offset]);

  const post = useMemo(() => generateDailyPost(currentDate), [currentDate]);
  const upcoming = useMemo(
    () => generateUpcomingDays(3, currentDate),
    [currentDate]
  );

  return (
    <main className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Pinterest Affiliate Content Engine
        </p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Daily Pin Post Generator
        </h1>
        <p className="max-w-2xl text-base text-slate-300">
          Generate a fully written Pinterest post crafted for affiliate
          marketing. Each blueprint includes a scroll-stopping hook, optimized
          description, CTA, hashtags, and talking points tailored for today.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-300">
          <span className="rounded-full border border-slate-700/60 bg-slate-900 px-4 py-2 font-medium text-slate-200">
            {formatDate(currentDate)}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOffset((value) => value - 1)}
              className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200 transition hover:border-emerald-500 hover:text-emerald-200"
            >
              Previous
            </button>
            <button
              onClick={() => setOffset(0)}
              className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-emerald-200 transition hover:bg-emerald-500/20"
            >
              Today
            </button>
            <button
              onClick={() => setOffset((value) => value + 1)}
              className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200 transition hover:border-emerald-500 hover:text-emerald-200"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <PostCard
        headline={post.title}
        hook={post.hook}
        description={post.description}
        cta={post.cta}
        hashtags={post.hashtags}
        boardIdea={post.boardIdea}
        talkingPoints={post.talkingPoints}
      />

      <section className="space-y-5">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-white">
            Prep Ahead: Upcoming Posts
          </h2>
          <p className="max-w-2xl text-sm text-slate-300">
            Build momentum by scheduling pins in advance. Each preview is locked
            to its calendar day so your messaging stays fresh.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {upcoming.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {item.title}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-emerald-100">
                {item.hook}
              </h3>
              <p className="mt-3 text-sm text-slate-300">
                {item.description.split("\n\n")[0]}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                CTA
              </p>
              <p className="mt-2 text-sm text-slate-200">{item.cta}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Hashtags
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {item.hashtags.join(" ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
