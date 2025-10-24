import { useCallback, useState } from "react";

interface PostCardProps {
  headline: string;
  hook: string;
  description: string;
  cta: string;
  hashtags: string[];
  boardIdea: string;
  talkingPoints: string[];
}

function formatPost({
  headline,
  hook,
  description,
  cta,
  hashtags
}: {
  headline: string;
  hook: string;
  description: string;
  cta: string;
  hashtags: string[];
}) {
  return `${headline}\n\nHook: ${hook}\n\nDescription:\n${description}\n\nCTA: ${cta}\n\nHashtags: ${hashtags.join(
    " "
  )}`;
}

export function PostCard({
  headline,
  hook,
  description,
  cta,
  hashtags,
  boardIdea,
  talkingPoints
}: PostCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(
      formatPost({ headline, hook, description, cta, hashtags })
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, [headline, hook, description, cta, hashtags]);

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-slate-900/40 backdrop-blur-lg">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">
            Pinterest Affiliate Daily
          </p>
          <h1 className="text-2xl font-semibold text-white">{headline}</h1>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-sm font-medium text-emerald-100 transition hover:bg-emerald-400/30"
        >
          {copied ? "Copied!" : "Copy Post"}
        </button>
      </header>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-200">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Hook
          </h2>
          <p className="mt-2 text-lg font-semibold text-emerald-50">{hook}</p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Pin Description
          </h2>
          <p className="mt-2 whitespace-pre-line text-base text-slate-100">
            {description}
          </p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Call To Action
          </h2>
          <p className="mt-2 text-base text-emerald-200">{cta}</p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Hashtags
          </h2>
          <p className="mt-2 text-base text-slate-100">
            {hashtags.join(" ")}
          </p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Pin Board Angle
          </h2>
          <p className="mt-2 text-base text-slate-100">{boardIdea}</p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
            Talking Points
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {talkingPoints.map((point) => (
              <li key={point} className="text-base text-slate-200">
                {point}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
