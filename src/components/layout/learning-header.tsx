"use client";

import { useState } from "react";
import { lessons } from "@/features/javascript/lessons";

export function LearningHeader({ theme, toggleTheme, openMenu, selectLesson }: { theme: string; toggleTheme: () => void; openMenu: () => void; selectLesson: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const results = lessons.filter(l => (l.title + " " + l.level).toLowerCase().includes(query.toLowerCase()));
  return (
    <header className="learning-header">
      <button className="icon-button mobile-menu" onClick={openMenu} aria-label="Open navigation">☰</button>
      <a href="#overview" className="brand" aria-label="Dev Atlas home"><span className="brand-mark" aria-hidden="true">⌁</span><span>Dev<span className="brand-accent">Atlas</span></span></a>
      <span className="header-description">Developer learning handbook</span>
      <div className="search-wrap">
        <div className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Search topics" placeholder="Search topics..." value={query} onChange={e => { setQuery(e.target.value); setFocused(true); }} onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.parentElement?.parentElement?.contains(e.relatedTarget)) setFocused(false); }} onKeyDown={e => { if (e.key === "Escape") setFocused(false); if (e.key === "Enter" && results[0]) { selectLesson(results[0].id); setQuery(""); setFocused(false); } }} /></div>
        {focused && query && <div className="search-results">{results.length ? results.map(l => <button key={l.id} onClick={() => { selectLesson(l.id); setQuery(""); setFocused(false); }}><span>{l.title}</span><small>{l.level}</small></button>) : <p>No matching published lessons.</p>}</div>}
      </div>
      <div className="header-actions">
        <button className="icon-button" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>{theme === "dark" ? "☀" : "☾"}</button>
        <a className="repo-link" href="https://github.com/maquib22/dev-atlas" target="_blank" rel="noreferrer" aria-label="Dev Atlas GitHub repository">GitHub ↗</a>
      </div>
    </header>
  );
}
