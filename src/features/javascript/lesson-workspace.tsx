"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LearningHeader } from "@/components/layout/learning-header";
import { TopicSidebar } from "@/components/layout/topic-sidebar";
import { CodePanel } from "./code-panel";
import { lessons, sections, type Lesson } from "./lessons";

const STORAGE_EVENT = "dev-atlas-storage";
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(STORAGE_EVENT, callback); };
}
function useStored(key: string, fallback: string) {
  const value = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  }, () => fallback);
  return [value, (next: string) => {
    try { localStorage.setItem(key, next); window.dispatchEvent(new Event(STORAGE_EVENT)); } catch { /* storage may be unavailable */ }
  }] as const;
}

function Quiz({ lesson }: { lesson: Lesson }) {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = lesson.quiz.filter((q, i) => selected[i] === q.answer).length;
  return <div className="quiz-card">
    {lesson.quiz.map((q, i) => <fieldset key={q.question} className="quiz-question">
      <legend>{i + 1}. {q.question}</legend>
      {q.options.map((o, j) => <label key={o} className={`quiz-option ${selected[i] === j ? "option-selected" : ""} ${submitted && j === q.answer ? "option-correct" : ""}`}><input type="radio" name={`question-${i}`} checked={selected[i] === j} disabled={submitted} onChange={() => setSelected(prev => ({ ...prev, [i]: j }))}/><span>{o}</span></label>)}
      {submitted && <p className={selected[i] === q.answer ? "success-text" : "error-text"}>{selected[i] === q.answer ? "Correct. " : "Not quite. "}{q.explanation}</p>}
    </fieldset>)}
    <div className="quiz-actions">
      {submitted ? <><strong>{score} / {lesson.quiz.length} correct</strong><button className="secondary-button" onClick={() => { setSelected({}); setSubmitted(false); }}>Try again</button></> : <button className="primary-button" disabled={Object.keys(selected).length !== lesson.quiz.length} onClick={() => setSubmitted(true)}>Check answers</button>}
    </div>
  </div>;
}

function LessonContent({ selectLesson, lesson, complete, toggleComplete, currentSection }: { selectLesson: (id: string) => void; lesson: Lesson; complete: boolean; toggleComplete: () => void; currentSection: string }) {
  const [notes, setNotes] = useStored(`dev-atlas-notes-${lesson.id}`, "");
  const [step, setStep] = useState(0);
  return <main id="overview" className="lesson-main">
    <div className="breadcrumb"><span>JavaScript</span><span aria-hidden="true">›</span><span>{lesson.level}</span></div>
    <div className="lesson-heading">
      <div><span className="lesson-kicker">JAVASCRIPT HANDBOOK</span><h1>{lesson.title}</h1><p>{lesson.description}</p></div>
      <span className="level-tag">{lesson.level}</span>
    </div>
    <nav className="lesson-tabs" aria-label="Lesson activities">{[{id:"overview",label:"Learn"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"},{id:"quiz",label:"MCQ"},{id:"notes",label:"Notes"}].map(t=><a key={t.id} href={`#${t.id}`} className={currentSection === t.id || (t.id==="overview" && currentSection==="mental-model") ? "tab-active" : undefined}>{t.label}</a>)}</nav>
    <details className="compact-index"><summary>On this page</summary><nav aria-label="Lesson sections">{sections.map(s=><a href={`#${s.id}`} key={s.id}>{s.label}</a>)}</nav></details>
    <section className="lesson-section intro-section">
      <h2>Overview</h2>
      {lesson.paragraphs.map(p => <p key={p}>{p}</p>)}
      <div className="insight"><span className="insight-icon">↳</span><div><strong>Think like the engine</strong><p>Trace one operation at a time. Predict the result before you run the code.</p></div></div>
    </section>
    <section className="lesson-section" id="mental-model">
      <div className="section-title"><h2>Mental model</h2><span className="small-muted">Interactive walkthrough</span></div>
      <div className="model-card">
        <div className="model-steps">{lesson.steps.map((s, i) => <button key={s.title} onClick={() => setStep(i)} className={step === i ? "model-step active" : "model-step"}><span className="step-number">{i+1}</span><span>{s.title}</span></button>)}</div>
        <div className="model-detail"><strong>{lesson.steps[step].title}</strong><p>{lesson.steps[step].detail}</p><div className="model-controls"><button className="secondary-button" disabled={step === 0} onClick={() => setStep(s=>s-1)}>← Previous</button><button className="primary-button" disabled={step === lesson.steps.length-1} onClick={() => setStep(s=>s+1)}>Next →</button></div></div>
      </div>
    </section>
    <section className="lesson-section" id="examples">
      <div className="section-title"><h2>Code example</h2><span className="small-muted">Editable JavaScript</span></div>
      <p>Predict the output, run the code, then change a value and observe what happens.</p>
      <CodePanel initialCode={lesson.example} label={`${lesson.id}.js`}/>
    </section>
    <section className="lesson-section" id="practice">
      <h2>Implementation challenge</h2>
      <p className="challenge-title">{lesson.challenge.title}</p><p>{lesson.challenge.instructions}</p>
      <details className="hint-panel"><summary>Need a hint?</summary><p>{lesson.challenge.hint}</p></details>
      <CodePanel initialCode={lesson.challenge.starter} tests={lesson.challenge.tests} label="solution.js"/>
    </section>
    <section className="lesson-section" id="quiz"><h2>Knowledge check</h2><p>Test your understanding without referring to the explanation.</p><Quiz lesson={lesson}/></section>
    <section className="lesson-section" id="interview"><h2>Interview questions</h2><ul className="interview-list">{lesson.interview.map(q => <li key={q}>{q}</li>)}</ul></section>
    <section className="lesson-section" id="notes"><h2>My notes</h2><label className="small-muted" htmlFor="lesson-notes">Saved in this browser</label><textarea id="lesson-notes" className="notes-input" rows={5} placeholder="Summarize the concept in your own words..." value={notes} onChange={e=>setNotes(e.target.value)}/></section>
    <div className="complete-bar"><div><strong>{complete ? "Lesson completed" : "Finished this lesson?"}</strong><p className="muted">{complete ? "You can revisit it anytime." : "Mark it complete after practicing and checking your answers."}</p></div><button className={complete ? "secondary-button" : "primary-button"} onClick={toggleComplete}>{complete ? "✓ Completed · Undo" : "Mark complete →"}</button></div>
    <nav className="lesson-pager" aria-label="Published lesson navigation">
      {lessons.map((item, index) => {
        const offset = index - lessons.indexOf(lesson);
        if (Math.abs(offset) !== 1) return null;
        return <button data-direction={offset} key={item.id} onClick={() => selectLesson(item.id)}>
          <small>{offset < 0 ? "← Previous lesson" : "Next lesson →"}</small>
          {item.title}
        </button>;
      })}
    </nav>
  </main>;
}

function PageIndex({ completed, currentSection }: { completed: string[]; currentSection: string }) {
  const percent = Math.round(completed.length / lessons.length * 100);
  return <aside className="page-index" aria-label="Lesson contents">
    <div className="index-inner">
      <h2>On this page</h2>
      <nav aria-label="Lesson sections">{sections.map(s => <a href={`#${s.id}`} key={s.id} aria-current={currentSection === s.id ? "location" : undefined} className={currentSection === s.id ? "index-first" : ""}>{s.label}</a>)}</nav>
      <div className="index-progress"><h2>Learning progress</h2><div className="progress-caption"><span>JavaScript</span><strong>{completed.length} / {lessons.length}</strong></div><div className="progress-track" role="progressbar" aria-label="Published lessons completed" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{width:`${percent}%`}}/></div><p>{percent}% of published lessons</p></div>
    </div>
  </aside>;
}

export function LessonWorkspace() {
  const [active, setActive] = useState(lessons[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("overview");
  useEffect(() => {
    const update = () => {
      let visible = "overview";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 110) visible = section.id;
      }
      setCurrentSection(visible);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [active]);
  const [theme, setTheme] = useStored("dev-atlas-theme", "dark");
  const [progress, setProgress] = useStored("dev-atlas-progress", "");
  const completed = progress.split(",").filter(id=>lessons.some(l=>l.id===id));
  const lesson = lessons.find(l=>l.id===active) ?? lessons[0];
  function select(id: string) { setActive(id); setCurrentSection("overview"); setMenuOpen(false); window.scrollTo({top:0, behavior:"instant"}); }
  function toggleComplete() { setProgress((completed.includes(active) ? completed.filter(id=>id!==active) : [...completed,active]).join(",")); }
  return <div className="learning-app" data-theme={theme} onKeyDown={e=>{if(e.key==="Escape") setMenuOpen(false);}}>
    <LearningHeader theme={theme} toggleTheme={()=>setTheme(theme==="dark" ? "light" : "dark")} openMenu={()=>setMenuOpen(true)} selectLesson={select}/>
    <div className="learning-grid">
      <TopicSidebar active={active} completed={completed} open={menuOpen} close={()=>setMenuOpen(false)} select={select}/>
      <LessonContent selectLesson={select} key={active} lesson={lesson} complete={completed.includes(active)} toggleComplete={toggleComplete} currentSection={currentSection}/>
      <PageIndex completed={completed} currentSection={currentSection}/>
    </div>
  </div>;
}
