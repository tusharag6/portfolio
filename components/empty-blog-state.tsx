export default function EmptyBlogState() {
  return (
    <div className="rounded-xl border border-dashed border-slate-300/90 dark:border-[#4b4a48]/80 bg-white/70 dark:bg-[#1b1b1a] p-6">
      <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#efd395]/12 dark:ring-1 dark:ring-inset dark:ring-[#efd395]/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-[#efd395]">
        Publishing soon
      </span>
      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
        No articles published yet. <a className="inline-flex items-center underline" href="/rss.xml">Subscribe via RSS</a> for new posts.
      </p>
    </div>
  );
}
