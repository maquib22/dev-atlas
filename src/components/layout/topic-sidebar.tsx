"use client";

import { curriculum } from "@/features/javascript/lessons";

const tracks = [{ icon: "⚛", name: "React", color: "#22d3ee" }, { icon: "TS", name: "TypeScript", color: "#60a5fa" }, { icon: "N", name: "Next.js", color: "currentColor" }, { icon: "JS", name: "Node.js", color: "#76ca84" }, { icon: "◇", name: "DSA", color: "#a78bfa" }, { icon: "⌘", name: "System Design", color: "#fb923c" }];

export function TopicSidebar({ active, completed, open, close, select }: { active: string; completed: string[]; open: boolean; close: () => void; select: (id: string) => void }) {
  return (
    <>
      {open && <button className="drawer-backdrop" aria-label="Close navigation" onClick={close} />}
      <aside className={`topic-sidebar ${open ? "is-open" : ""}`} aria-label="Learning navigation">
        <div className="sidebar-top"><span className="eyebrow">Learning tracks</span><button className="icon-button drawer-close" aria-label="Close navigation" onClick={close}>×</button></div>
        <details open className="track active-track">
          <summary><span className="track-icon js-icon">JS</span> JavaScript <span className="track-arrow">⌄</span></summary>
          <nav aria-label="JavaScript topics" className="module-list">
            {curriculum.map(module => {
              const available = module.topics.filter(topic => topic.lesson);
              const done = available.filter(topic => completed.includes(topic.id)).length;
              return (
                <details key={module.title} className="module"
                  open={available.some(topic => topic.id === active)}>
                  <summary>
                    <span>{module.title}</span>
                    <small>{available.length ? `${done}/${available.length} done` : "Planned"}</small>
                  </summary>
                  <div className="topic-list">
                    {module.topics.map(({ id, title, lesson }) => lesson ? (
                      <button key={id} className={`topic-link ${active === id ? "selected" : ""}`}
                        aria-current={active === id ? "page" : undefined} onClick={() => select(id)}>
                        <span className={`topic-dot ${completed.includes(id) ? "complete" : ""}`}>
                          {completed.includes(id) ? "✓" : ""}
                        </span>
                        {title}
                      </button>
                    ) : (
                      <span key={id} className="topic-link planned">
                        {title}{available.length > 0 && <small>Planned</small>}
                      </span>
                    ))}
                  </div>
                </details>
              );
            })}
          </nav>
        </details>
        {tracks.map(t => <details key={t.name} className="track"><summary><span className="track-icon" style={{color:t.color}}>{t.icon}</span>{t.name}<span className="track-arrow">⌄</span></summary><p className="track-note">Coming in a future learning track.</p></details>)}
        <div className="sidebar-footer"><span className="status-dot" /> JavaScript curriculum in development</div>
      </aside>
    </>
  );
}
