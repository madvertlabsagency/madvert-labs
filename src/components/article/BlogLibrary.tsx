"use client";

import { useState } from "react";
import Link from "next/link";
import type { BlogEntry } from "@/content/blog-index";

export function BlogLibrary({ entries }: { entries: BlogEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = entries.filter((entry) => {
    const text = [entry.title, entry.description, entry.category].join(" ").toLowerCase();
    return (!category || entry.category === category) && words.every((word) => text.includes(word));
  });
  const categories = [...new Set(entries.map((entry) => entry.category))].sort();

  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-[2fr_1fr]">
        <label className="grid gap-2 font-semibold">Search articles
          <input type="search" placeholder="Try local SEO or lead generation" value={query}
            onChange={(event) => setQuery(event.target.value)} className="panel w-full px-4 py-3 text-ink" />
        </label>
        <label className="grid gap-2 font-semibold">Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}
            className="panel w-full px-4 py-3 text-ink">
            <option value="">All categories</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="mt-5 text-ink-2">Showing {visible.length} of {entries.length} articles</p>
      {visible.length === 0 && (
        <button type="button" className="mt-4 font-semibold text-accent-text"
          onClick={() => { setCategory(""); setQuery(""); }}>Clear filters</button>
      )}
      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visible.map((entry) => (
          <li key={entry.href} className="panel p-6 sm:p-8">
            <article>
              <p className="t-label">{entry.category}</p>
              <h3 className="t-h3 mt-3"><Link href={entry.href} className="hover:text-accent-text">{entry.title}</Link></h3>
              <p className="mt-3 text-ink-2">{entry.description}</p>
              <p className="mt-5 text-sm text-ink-3">{entry.author} · <time dateTime={entry.updated}>{entry.updated}</time></p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
