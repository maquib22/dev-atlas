"use client";

import { lessons } from "@/features/javascript/lessons";

const upcoming = ["Arrays & objects", "Functions", "Prototypes & inheritance", "Async JavaScript", "Browser APIs", "Performance & patterns"];
const tracks = [{ icon: "⚛", name: "React", color: "#22d3ee" }, { icon: "TS", name: "TypeScript", color: "#60a5fa" }, { icon: "N", name: "Next.js", color: "currentColor" }, { icon: "JS", name: "Node.js", color: "#76ca84" }, { icon: "◇", name: "DSA", color: "#a78bfa" }, { icon: "⌘", name: "System Design", color: "#fb923c" }];

export function TopicSidebar({ active, completed, open, close, select }: { active: string; completed: string[]; open: boolean; close: () => void; select: (id: string) => void }) {
  return (
    <>
      {open && <button className="drawer-backdrop" aria-label="Close navigation" onClick={close} />}
      <aside className={`topic-sidebar ${open ? "is-open" : ""}`} aria-label="Learning navigation">
        <div className="sidebar-top"><span className="eyebrow">Learning tracks</span><button className="icon-button drawer-close" aria-label="Close navigation" onClick={close}>×</button></div>
        <details open className="track active-track">
          <summary><span className="track-icon js-icon">JS</span> JavaScript <span className="track-arrow">⌄</span></summary>
          <nav aria-label="JavaScript topics" className="topic-list">
            {[lessons[1], lessons[0], lessons[2]].map(l => <button key={l.id} className={`topic-link ${active === l.id ? "selected" : ""}`} aria-current={active === l.id ? "page" : undefined} onClick={() => select(l.id)}><span className={`topic-dot ${completed.includes(l.id) ? "complete" : ""}`}>{completed.includes(l.id) ? "✓" : ""}</span>{l.title}</button>)}
            {upcoming.map(title => <span className="topic-link planned" key={title}><span className="topic-dot"/>{title}<span className="planned-symbol" title="Planned lesson">·</span></span>)}
          </nav>
        </details>
        {tracks.map(t => <details key={t.name} className="track"><summary><span className="track-icon" style={{color:t.color}}>{t.icon}</span>{t.name}<span className="track-arrow">⌄</span></summary><p className="track-note">Coming in a future learning track.</p></details>)}
        <div className="sidebar-footer"><span className="status-dot" /> JavaScript curriculum in development</div>
      </aside>
    </>
  );
}
