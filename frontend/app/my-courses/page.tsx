"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./myCourses.module.css";

/* ---------------------------------------------------------------
   Course data matching the design mock-up
   --------------------------------------------------------------- */
type CourseStatus = "in-progress" | "not-started" | "completed";

type Course = {
  slug: string;
  image: string;
  title: string;
  status: CourseStatus;
  lessons: string;
  hours: string;
  progress: number; // 0-100
  statusText: string;
};

const courses: Course[] = [
  {
    slug: "react-js-web-development",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=70",
    title: "React.js Web Development",
    status: "in-progress",
    lessons: "24 Lessons",
    hours: "12 Hours",
    progress: 60,
    statusText: "Continue where you left off.",
  },
  {
    slug: "node-js-express-js",
    image: "https://images.unsplash.com/photo-1543792633-f58c8a70c3b5?w=500&q=70",
    title: "Node.js & Express.js",
    status: "not-started",
    lessons: "18 Lessons",
    hours: "10 Hours",
    progress: 0,
    statusText: "Start your learning journey.",
  },
  {
    slug: "aws-cloud-fundamentals",
    image: "https://images.unsplash.com/photo-1544454498-6e1a8e16170e?w=500&q=70",
    title: "AWS Cloud Fundamentals",
    status: "completed",
    lessons: "16 Lessons",
    hours: "8 Hours",
    progress: 100,
    statusText: "You have completed this course.",
  },
  {
    slug: "typescript-for-developers",
    image: "https://images.unsplash.com/photo-1587620962725-abab77b9d344?w=500&q=70",
    title: "TypeScript for Developers",
    status: "in-progress",
    lessons: "20 Lessons",
    hours: "10 Hours",
    progress: 35,
    statusText: "Keep going! You're 35% complete.",
  },
];

/* ---------------------------------------------------------------
   Small inline SVG icons (stroke = currentColor)
   --------------------------------------------------------------- */
const Ico = {
  user: "M19 21a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  book: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",
  heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3.05 1.29-3.826 3-0.776-1.71-2.066-3-3.826-3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.51 4.04 3 5.5l7 7Z",
  map: "M21 10c0 7-3 9-3 9H5s-3-2-3-9 3-9 3-9 3 2 3 9zM9 11l-3-3m10 0l3-3m13 13l-3-3m-13 0l-3-3M5 16l3-3m10 0l3-3",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8-3a8 8 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a8 8 0 0 0-2-1.2L15 2h-4l-.5 2.6a8 8 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A8 8 0 0 0 6 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 2 1.2L11 22h4l.5-2.6a8 8 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
  close: "M6 18L18 6M6 6l12 12",
  play: "M14.752 11.118l-3.12-2.228a.5.5 0 0 0-.873.553v8.304c0 .348.217.685.584.843a.5.5 0 0 0 .873-.553V11.893l3.12 2.229a.5.5 0 0 0 .873-.553V6.143c0-.347-.217-.684-.584-.843a.5.5 0 0 0-.873.553v4.424a.5.5 0 0 0 .873.553V11.67c0 .348-.217.685-.584.843a.5.5 0 0 0-.873.552",
  chart: "M13 10V3L4 14h7v7l9-11h-7z",
  certificate: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm-2 3l2 4 2-4",
};

function I({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export default function MyCoursesPage() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<"all" | "progress" | "completed" | "not-started">(
    "all"
  );

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const tabCounts = {
    all: courses.length,
    progress: courses.filter((c) => c.status === "in-progress").length,
    completed: courses.filter((c) => c.status === "completed").length,
    "not-started": courses.filter((c) => c.status === "not-started").length,
  };

  const filtered =
    activeTab === "all"
      ? courses
      : courses.filter((c) => c.status === activeTab);

  const statusLabel: Record<CourseStatus, string> = {
    "in-progress": "In Progress",
    "not-started": "Not Started",
    completed: "Completed",
  };
  const statusVariant: Record<CourseStatus, string> = {
    "in-progress": "inProgress",
    "not-started": "notStarted",
    completed: "completed",
  };

  return (
    <main className={styles.page}>
      {/* ---------- BREADCRUMB ---------- */}
      <nav className={styles.crumb}>
        <div className={styles.crumbInner}>
          <Link href="/profile">⌂ Dashboard</Link>
          <span>›</span>
          <span>My IT Courses</span>
        </div>
      </nav>

      {/* ---------- HERO BANNER ---------- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMark}>
              <I d={Ico.book} size={40} />
              <div>
                <h1>
                  My IT <em>Courses</em>
                </h1>
                <p>Manage and continue your enrolled IT courses.</p>
              </div>
            </div>
          </div>
          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.arch}>
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=70"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONTENT ---------- */}
      <div className={styles.container}>
        <div className={styles.layout}>
          {/* ===== LEFT SIDEBAR ===== */}
          <aside className={styles.sidebar}>
            <div className={styles.userCard}>
              <div className={styles.avatarWrap}>
                <I d={Ico.user} size={34} />
              </div>
              <div className={styles.userName}>Muhammad Ikram</div>
              <div className={styles.userEmail}>ikram@example.com</div>
              <div className={styles.userRole}>Student</div>
            </div>
            <ul className={styles.sideNav}>
              <li>
                <Link href="/dashboard" className={isActive("/dashboard") ? styles.activeLink : ""}>
                  <I d={Ico.grid} size={18} /> Dashboard
                </Link>
              </li>
              <li>
                <Link href="/my-courses" className={isActive("/my-courses") ? styles.activeLink : ""}>
                  <I d={Ico.book} size={18} /> My IT Courses
                </Link>
              </li>
              <li>
                <Link href="/certificates" className={isActive("/certificates") ? styles.activeLink : ""}>
                  <I d={Ico.certificate} size={18} /> Certificates
                </Link>
              </li>
              <li>
                <Link href="/orders" className={isActive("/orders") ? styles.activeLink : ""}>
                  <I d={Ico.map} size={18} /> My Orders
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className={isActive("/wishlist") ? styles.activeLink : ""}>
                  <I d={Ico.heart} size={18} /> Wishlist
                </Link>
              </li>
              <li>
                <Link href="/addresses" className={isActive("/addresses") ? styles.activeLink : ""}>
                  <I d={Ico.map} size={18} /> Addresses
                </Link>
              </li>
              <li>
                <Link href="/profile" className={isActive("/profile") ? styles.activeLink : ""}>
                  <I d={Ico.settings} size={18} /> Profile Settings
                </Link>
              </li>
              <li>
                <Link href="/change-password" className={isActive("/change-password") ? styles.activeLink : ""}>
                  <I d={Ico.settings} size={18} /> Change Password
                </Link>
              </li>
              <li>
                <Link href="/logout" className={styles.logoutLink}>
                  <I d={Ico.close} size={18} /> Logout
                </Link>
              </li>
            </ul>
          </aside>

          {/* ===== MAIN CONTENT ===== */}
          <div className={styles.content}>
            <div className={styles.contentHead}>
              <h1>My IT Courses</h1>
              <p>
                View all your enrolled courses, track your progress, and
                continue learning.
              </p>
            </div>

            <div className={styles.filters}>
              <div className={styles.filterTabs}>
                <button
                  className={`${styles.filterBtn} ${
                    activeTab === "all" ? styles.active : ""
                  }`}
                  onClick={() => setActiveTab("all")}
                >
                  All Courses ({tabCounts.all})
                </button>
                <button
                  className={`${styles.filterBtn} ${
                    activeTab === "progress" ? styles.active : ""
                  }`}
                  onClick={() => setActiveTab("progress")}
                >
                  In Progress ({tabCounts.progress})
                </button>
                <button
                  className={`${styles.filterBtn} ${
                    activeTab === "completed" ? styles.active : ""
                  }`}
                  onClick={() => setActiveTab("completed")}
                >
                  Completed ({tabCounts.completed})
                </button>
                <button
                  className={`${styles.filterBtn} ${
                    activeTab === "not-started" ? styles.active : ""
                  }`}
                  onClick={() => setActiveTab("not-started")}
                >
                  Not Started ({tabCounts["not-started"]})
                </button>
              </div>
              <div className={styles.searchWrap}>
                <input
                  type="text"
                  placeholder="Search your courses…"
                  aria-label="Search courses"
                />
              </div>
            </div>

            <div className={styles.grid}>
              {filtered.map((course) => (
                <article key={course.slug} className={styles.card}>
                  <div className={styles.cardImage}>
                    <img src={course.image} alt={course.title} />
                    <span
                      className={`${styles.statusTag} ${styles[statusVariant[course.status]]}`
                    }>
                      {statusLabel[course.status]}
                    </span>
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardHead}>
                      <div className={styles.cardMeta}>
                        <span>{course.lessons}</span>
                        <span>•</span>
                        <span>{course.hours}</span>
                      </div>
                      <h2 className={styles.cardTitle}>{course.title}</h2>
                    </div>
                    <p className={styles.statusText}>{course.statusText}</p>
                    <div className={styles.progressRow}>
                      <span>Progress</span>
                      <b>{course.progress}%</b>
                    </div>
                    <div className={styles.bar}>
                      <span style={{ width: `${course.progress}%` }} />
                    </div>
                    <div className={styles.actions}>
                      {course.status === "completed" ? (
                        <>
                          <Link href={`/my-courses/${course.slug}`} className={styles.btnOutline}>
                            View Certificate
                          </Link>
                          <Link
                            href={`/my-courses/${course.slug}`}
                            className={styles.btnPrimary}
                          >
                            Course Details
                          </Link>
                        </>
                      ) : course.status === "in-progress" ? (
                        <>
                          <Link
                            href={`/my-courses/${course.slug}`}
                            className={styles.btnPrimary}
                          >
                            Continue Learning
                          </Link>
                          <Link
                            href={`/my-courses/${course.slug}`}
                            className={styles.btnOutline}
                          >
                            Course Details
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            href={`/my-courses/${course.slug}`}
                            className={styles.btnPrimary}
                          >
                            Start Course
                          </Link>
                          <Link
                            href={`/my-courses/${course.slug}`}
                            className={styles.btnOutline}
                          >
                            Course Details
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
