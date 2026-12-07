"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./coursePlayer.module.css";
import type { PlayerCourse, PlayerLesson } from "./playerData";

/* ---------------------------------------------------------------
   Flatten lessons once so Prev/Next can walk the whole course
   --------------------------------------------------------------- */
type FlatLesson = PlayerLesson & { section: string };

/* ---------------------------------------------------------------
   Small inline icons (stroke = currentColor, no icon library)
   --------------------------------------------------------------- */
const Ico = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  check: "M5 13l4 4 10-10",
  play: "M8 5v14l11-7z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5m-18 4l9 5 9-5",
  calendar: "M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm-3 6l3-3 3 3",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0-3a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zm0 0v5h5",
  code: "M9 17l-5-5 5-5m6 10l5-5-5-5",
  link: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
  download: "M12 4v11m0 0l-4-4m4 4l4-4M5 20h14",
  external: "M14 4h6m0 0v6m0-6L10 14M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3",
  msg: "M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z",
  note: "M5 4h14v12l-5 5H5V4zm10 17v-5h5",
  prev: "M15 6l-6 6 6 6",
  next: "M9 6l6 6-6 6",
  pause: "M9 5v14M15 5v14",
  volume: "M11 5L6 9H3v6h3l5 4V5zm4.5 4.5a4 4 0 0 1 0 5",
  cc: "M4 6h16v12H4zM8 11a2 2 0 1 0 0 2m8-2a2 2 0 1 0 0 2",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8-3a8 8 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a8 8 0 0 0-2-1.2L15 2h-4l-.5 2.6a8 8 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A8 8 0 0 0 6 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 2 1.2L11 22h4l.5-2.6a8 8 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
  pip: "M4 6h16v12H4zm8 6h6v4h-6z",
  full: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  skipNext: "M6 5v14l8-7-8-7zm10 0h2v14h-2z",
  cert: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm-2 3l2 4 2-4M9 21H5v-4m14 4h4v-4",
};

function I({ d, size = 18, fill = false }: { d: string; size?: number; fill?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={fill ? 0 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

/* ---------------------------------------------------------------
   React atom mark (used in hero + video thumbnail)
   --------------------------------------------------------------- */
function ReactMark({ size = 64, color = "#61dafb" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="4">
        <ellipse cx="50" cy="50" rx="44" ry="17" />
        <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(120 50 50)" />
      </g>
      <circle cx="50" cy="50" r="8" fill={color} />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Mosque silhouette (decorative, bottom of the left card)
   --------------------------------------------------------------- */
function MosqueSilhouette() {
  return (
    <svg className={styles.mosque} viewBox="0 0 240 90" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <g fill="currentColor">
        {/* left minaret */}
        <rect x="14" y="34" width="7" height="52" rx="1" />
        <path d="M17.5 22c4 5 4 9 0 12-4-3-4-7 0-12z" />
        {/* right minaret */}
        <rect x="219" y="34" width="7" height="52" rx="1" />
        <path d="M222.5 22c4 5 4 9 0 12-4-3-4-7 0-12z" />
        {/* side domes */}
        <path d="M42 86V64c0-11 9-20 20-20s20 9 20 20v22z" />
        <path d="M158 86V64c0-11 9-20 20-20s20 9 20 20v22z" />
        <path d="M62 40c0-6 3-9 0-14-3 5 0 8 0 14z" />
        <path d="M178 40c0-6 3-9 0-14-3 5 0 8 0 14z" />
        {/* main dome */}
        <path d="M92 86V62c0-16 12-29 28-29s28 13 28 29v24z" />
        <path d="M120 30c0-8 4-12 0-19-4 7 0 11 0 19z" />
        {/* arch cut-outs */}
        <path d="M112 86V72c0-5 4-9 8-9s8 4 8 9v14z" fill="#ffffff" opacity="0.001" />
      </g>
      {/* ground line */}
      <rect x="0" y="86" width="240" height="4" fill="currentColor" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Course Player
   --------------------------------------------------------------- */
export function CoursePlayer({ course }: { course: PlayerCourse }) {
  const flat: FlatLesson[] = useMemo(
    () =>
      course.sections.flatMap((s) => s.lessons.map((l) => ({ ...l, section: s.title }))),
    [course.sections]
  );

  const [activeN, setActiveN] = useState(1);
  const [openSections, setOpenSections] = useState<number[]>([0, 1]);
  const [tab, setTab] = useState("Overview");
  const [playing, setPlaying] = useState(false);
  const [discussionCount, setDiscussionCount] = useState(12);

  const active = flat.find((l) => l.n === activeN) ?? flat[0];
  const activeIdx = flat.findIndex((l) => l.n === active.n);
  const prev = activeIdx > 0 ? flat[activeIdx - 1] : null;
  const next = activeIdx < flat.length - 1 ? flat[activeIdx + 1] : null;

  const toggleSection = (i: number) =>
    setOpenSections((list) =>
      list.includes(i) ? list.filter((x) => x !== i) : [...list, i]
    );

  const tabs = [
    { name: "Overview", icon: Ico.folder },
    { name: "Resources", icon: Ico.download },
    { name: "Notes", icon: Ico.note },
    { name: "Discussion", icon: Ico.msg },
  ];

  const description =
    course.descriptions[active.n] ??
    "Follow along with the video, then try the practice steps on your own before moving to the next lesson.";

  return (
    <main className={styles.page}>
      {/* ---------- BREADCRUMB ---------- */}
      <div className={styles.crumb}>
        <div className={styles.crumbInner}>
          <Link href="/profile"><I d={Ico.home} size={14} /> Dashboard</Link>
          <span>›</span>
          <Link href="/courses">My IT Courses</Link>
          <span>›</span>
          <span>{course.titleMain} {course.titleAccent}</span>
        </div>
      </div>

      {/* ---------- HERO BANNER ---------- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroMark}><ReactMark size={62} color="#ffffff" /></span>
            <div>
              <h1>
                {course.titleMain} <em>{course.titleAccent}</em>
              </h1>
              <p>{course.subtitle}</p>
            </div>
          </div>
          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.arch}>
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=70"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- THREE-COLUMN LAYOUT ---------- */}
      <div className={styles.layout}>
        {/* ===== LEFT: course card ===== */}
        <aside className={styles.side}>
          <div className={styles.thumb}>
            <span className={styles.codeTag}>&lt;/&gt;</span>
            <ReactMark size={74} />
            <span className={`${styles.codeTag} ${styles.codeTagEnd}`}>&lt;/&gt;</span>
          </div>

          <h2 className={styles.sideTitle}>
            {course.titleMain} {course.titleAccent}
          </h2>

          <div className={styles.progressRow}>
            <span>Course Progress</span>
            <b>{course.progressPercent}%</b>
          </div>
          <div className={styles.bar} role="progressbar" aria-valuenow={course.progressPercent} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${course.progressPercent}%` }} />
          </div>

          <ul className={styles.stats}>
            <li><span className={styles.statIcon}><I d={Ico.play} size={16} fill /></span>{course.totalLessonsLabel}</li>
            <li><span className={styles.statIcon}><I d={Ico.clock} size={16} /></span>{course.hours}</li>
            <li><span className={styles.statIcon}><I d={Ico.layers} size={16} /></span>{course.level}</li>
            <li className={styles.statStack}>
              <span className={styles.statIcon}><I d={Ico.calendar} size={16} /></span>
              <span>Enrolled on<br /><b>{course.enrolledOn}</b></span>
            </li>
          </ul>

          <div className={styles.certCard}>
            <span className={styles.certIcon}><I d={Ico.cert} size={22} /></span>
            <div>
              <b>Certificate</b>
              <p>Earn a certificate after completing this course.</p>
            </div>
          </div>
          <button type="button" className={styles.certBtn}>
            <I d={Ico.award} size={16} /> View Certificate
          </button>

          <MosqueSilhouette />
        </aside>

        {/* ===== CENTER: video + lesson ===== */}
        <section className={styles.center}>
          <div className={styles.player}>
            <img
              className={styles.playerBg}
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1200&q=70"
              alt=""
            />
            <div className={styles.playerShade} />
            <span className={styles.playerBadge}>React.js Course</span>
            <h2 className={styles.playerTitle}>{active.title}</h2>
            <button
              type="button"
              className={styles.playBtn}
              aria-label={playing ? "Pause lesson video" : "Play lesson video"}
              onClick={() => setPlaying((p) => !p)}
            >
              <I d={playing ? Ico.pause : Ico.play} size={30} fill={!playing} />
            </button>

            <div className={styles.controls}>
              <div className={styles.timeline}>
                <span className={styles.timelineFill} />
                <span className={styles.timelineKnob} />
              </div>
              <div className={styles.controlRow}>
                <div className={styles.controlLeft}>
                  <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)}>
                    <I d={playing ? Ico.pause : Ico.play} size={17} fill={!playing} />
                  </button>
                  <button type="button" aria-label="Next lesson" onClick={() => next && setActiveN(next.n)}>
                    <I d={Ico.skipNext} size={17} fill />
                  </button>
                  <button type="button" aria-label="Mute"><I d={Ico.volume} size={17} /></button>
                  <span className={styles.time}>05:24 / 18:30</span>
                </div>
                <div className={styles.controlRight}>
                  <button type="button" aria-label="Closed captions"><I d={Ico.cc} size={17} /></button>
                  <button type="button" aria-label="Settings"><I d={Ico.gear} size={17} /></button>
                  <button type="button" aria-label="Mini player"><I d={Ico.pip} size={17} /></button>
                  <button type="button" aria-label="Fullscreen"><I d={Ico.full} size={17} /></button>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.lessonHead}>
            <div>
              <h2>Lesson {active.n}: {active.title}</h2>
              <p>{description}</p>
            </div>
            <div className={styles.lessonNav}>
              <button
                type="button"
                className={styles.prevBtn}
                disabled={!prev}
                onClick={() => prev && setActiveN(prev.n)}
              >
                <I d={Ico.prev} size={15} /> Previous
              </button>
              <button
                type="button"
                className={styles.nextBtn}
                disabled={!next}
                onClick={() => next && setActiveN(next.n)}
              >
                Next Lesson <I d={Ico.next} size={15} />
              </button>
            </div>
          </div>

          {/* TABS */}
          <div className={styles.tabs} role="tablist">
            {tabs.map((t) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={tab === t.name}
                className={tab === t.name ? styles.tabActive : ""}
                onClick={() => setTab(t.name)}
              >
                <I d={t.icon} size={16} />
                {t.name}
                {t.name === "Discussion" ? ` (${discussionCount})` : ""}
              </button>
            ))}
          </div>

          {/* TAB PANELS */}
          {tab === "Overview" && (
            <div className={styles.panelGrid}>
              <div className={styles.panel}>
                <h3 className={styles.panelHead}>
                  <span className={styles.panelIcon}><I d={Ico.target} size={18} /></span>
                  About This Lesson
                </h3>
                <ul className={styles.bullets}>
                  <li>What is React.js?</li>
                  <li>Key features and benefits</li>
                  <li>How it works (basic idea)</li>
                  <li>Real-world use cases</li>
                </ul>
              </div>

              <div className={styles.panel}>
                <h3 className={styles.panelHead}>
                  <span className={styles.panelIcon}><I d={Ico.folder} size={18} /></span>
                  Lesson Resources
                </h3>
                <ul className={styles.resList}>
                  <li>
                    <span><I d={Ico.file} size={17} /> Lesson Slides (PDF)</span>
                    <button type="button" aria-label="Download lesson slides"><I d={Ico.download} size={16} /></button>
                  </li>
                  <li>
                    <span><I d={Ico.code} size={17} /> Source Code (ZIP)</span>
                    <button type="button" aria-label="Download source code"><I d={Ico.download} size={16} /></button>
                  </li>
                  <li>
                    <span><I d={Ico.link} size={17} /> Useful Links</span>
                    <button type="button" aria-label="Open useful links"><I d={Ico.external} size={16} /></button>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {tab === "Resources" && (
            <div className={styles.panel}>
              <h3 className={styles.panelHead}>
                <span className={styles.panelIcon}><I d={Ico.download} size={18} /></span>
                All Course Resources
              </h3>
              <ul className={styles.resList}>
                <li>
                  <span><I d={Ico.file} size={17} /> Complete Course Slides (PDF)</span>
                  <button type="button" aria-label="Download course slides"><I d={Ico.download} size={16} /></button>
                </li>
                <li>
                  <span><I d={Ico.code} size={17} /> All Projects Source Code (ZIP)</span>
                  <button type="button" aria-label="Download all source code"><I d={Ico.download} size={16} /></button>
                </li>
                <li>
                  <span><I d={Ico.file} size={17} /> React Cheat Sheet (PDF)</span>
                  <button type="button" aria-label="Download cheat sheet"><I d={Ico.download} size={16} /></button>
                </li>
                <li>
                  <span><I d={Ico.link} size={17} /> Official React Documentation</span>
                  <button type="button" aria-label="Open React docs"><I d={Ico.external} size={16} /></button>
                </li>
              </ul>
            </div>
          )}

          {tab === "Notes" && (
            <div className={styles.panel}>
              <h3 className={styles.panelHead}>
                <span className={styles.panelIcon}><I d={Ico.note} size={18} /></span>
                My Notes — Lesson {active.n}
              </h3>
              <textarea
                className={styles.notes}
                placeholder="Write your notes for this lesson here… they are saved automatically as you type."
                defaultValue=""
              />
            </div>
          )}

          {tab === "Discussion" && (
            <div className={styles.panel}>
              <h3 className={styles.panelHead}>
                <span className={styles.panelIcon}><I d={Ico.msg} size={18} /></span>
                Lesson Discussion ({discussionCount})
              </h3>
              <ul className={styles.comments}>
                <li>
                  <span className={styles.avatar}>AH</span>
                  <div>
                    <b>Ahmad H. <small>· 2 days ago</small></b>
                    <p>Great explanation of what React is — the component idea finally clicked for me!</p>
                  </div>
                </li>
                <li>
                  <span className={styles.avatar}>SK</span>
                  <div>
                    <b>Sara K. <small>· 5 days ago</small></b>
                    <p>Is React.js still worth learning in 2026, or should I start with something else?</p>
                  </div>
                </li>
              </ul>
              <form
                className={styles.commentForm}
                onSubmit={(e) => {
                  e.preventDefault();
                  setDiscussionCount((c) => c + 1);
                  e.currentTarget.reset();
                }}
              >
                <input type="text" placeholder="Add a question or comment…" aria-label="Add a comment" required />
                <button type="submit">Post</button>
              </form>
            </div>
          )}
        </section>

        {/* ===== RIGHT: course content ===== */}
        <aside className={styles.content}>
          <header className={styles.contentHead}>
            <span className={styles.contentIcon}><I d={Ico.list} size={18} /></span>
            <h3>Course Content</h3>
            <span className={styles.lessonTotal}>{course.totalLessonsLabel}</span>
          </header>

          <p className={styles.contentProgress}>{course.progressLabel}</p>
          <div className={styles.bar} role="progressbar" aria-valuenow={course.progressPercent} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${course.progressPercent}%` }} />
          </div>

          <div className={styles.sections}>
            {course.sections.map((section, i) => {
              const isOpen = openSections.includes(i);
              const doneCount = section.lessons.filter((l) => l.state !== "locked").length;
              return (
                <div key={section.title} className={`${styles.section} ${isOpen ? styles.sectionOpen : ""}`}>
                  <button
                    type="button"
                    className={styles.sectionHead}
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(i)}
                  >
                    <span className={styles.sectionFolder}><I d={Ico.folder} size={16} /></span>
                    <span className={styles.sectionName}>{i + 1}. {section.title}</span>
                    <span className={styles.sectionCount}>{doneCount} / {section.lessons.length}</span>
                    <span className={`${styles.chev} ${isOpen ? styles.chevUp : ""}`}>▾</span>
                  </button>

                  {isOpen && (
                    <ul className={styles.lessonList}>
                      {section.lessons.map((lesson) => {
                        const isActive = lesson.n === active.n;
                        const locked = lesson.state === "locked";
                        return (
                          <li key={lesson.n}>
                            <button
                              type="button"
                              className={`${styles.lessonRow} ${isActive ? styles.lessonActive : ""} ${locked ? styles.lessonLocked : ""}`}
                              aria-current={isActive ? "true" : undefined}
                              onClick={() => !locked && setActiveN(lesson.n)}
                            >
                              <span className={styles.lessonState}>
                                {lesson.state === "done" ? (
                                  <span className={styles.doneMark}><I d={Ico.check} size={12} /></span>
                                ) : locked ? (
                                  <I d={Ico.lock} size={14} />
                                ) : (
                                  <I d={Ico.play} size={14} fill />
                                )}
                              </span>
                              <span className={styles.lessonName}>{lesson.n}. {lesson.title}</span>
                              <span className={styles.lessonDur}><I d={Ico.clock} size={12} /> {lesson.dur}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </main>
  );
}
