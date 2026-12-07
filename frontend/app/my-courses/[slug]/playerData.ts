export type PlayerLessonState = "done" | "open" | "locked";

export type PlayerLesson = {
  n: number;
  title: string;
  dur: string;
  state: PlayerLessonState;
};

export type PlayerSection = {
  title: string;
  lessons: PlayerLesson[];
};

export type PlayerCourse = {
  slug: string;
  titleMain: string;
  titleAccent: string;
  subtitle: string;
  totalLessonsLabel: string;
  progressLabel: string;
  progressPercent: number;
  hours: string;
  level: string;
  enrolledOn: string;
  sections: PlayerSection[];
  descriptions: Record<number, string>;
};

/* ---------------------------------------------------------------
   Enrolled course data — matches the design mock-up screen
   --------------------------------------------------------------- */
export const playerCourses: Record<string, PlayerCourse> = {
  "react-js-web-development": {
    slug: "react-js-web-development",
    titleMain: "React.js",
    titleAccent: "Web Development",
    subtitle: "Learn React from basics to advanced and build real-world projects.",
    totalLessonsLabel: "24 Lessons",
    progressLabel: "12 of 24 lessons completed (60%)",
    progressPercent: 60,
    hours: "12 Hours",
    level: "Intermediate",
    enrolledOn: "Nov 10, 2026",
    sections: [
      {
        title: "Getting Started",
        lessons: [
          { n: 1, title: "Introduction to React.js", dur: "18:30", state: "done" },
          { n: 2, title: "Setup & Installation", dur: "12:15", state: "done" },
          { n: 3, title: "Project Structure", dur: "15:20", state: "done" },
          { n: 4, title: "Your First React App", dur: "20:10", state: "done" },
        ],
      },
      {
        title: "Core Concepts",
        lessons: [
          { n: 5, title: "JSX and Components", dur: "16:45", state: "open" },
          { n: 6, title: "Props and State", dur: "20:05", state: "open" },
          { n: 7, title: "Event Handling", dur: "18:20", state: "locked" },
          { n: 8, title: "Conditional Rendering", dur: "14:50", state: "locked" },
          { n: 9, title: "Lists and Keys", dur: "13:40", state: "locked" },
          { n: 10, title: "Forms in React", dur: "22:15", state: "locked" },
        ],
      },
      {
        title: "Hooks in React",
        lessons: [
          { n: 11, title: "The useState Hook", dur: "15:30", state: "locked" },
          { n: 12, title: "The useEffect Hook", dur: "18:10", state: "locked" },
          { n: 13, title: "useContext & useReducer", dur: "16:05", state: "locked" },
          { n: 14, title: "Building Custom Hooks", dur: "19:20", state: "locked" },
        ],
      },
      {
        title: "Routing & Navigation",
        lessons: [
          { n: 15, title: "React Router Setup", dur: "14:25", state: "locked" },
          { n: 16, title: "Nested & Dynamic Routes", dur: "16:40", state: "locked" },
          { n: 17, title: "Protected Routes", dur: "15:15", state: "locked" },
        ],
      },
      {
        title: "Project & Deployment",
        lessons: [
          { n: 18, title: "Planning the Project", dur: "20:00", state: "locked" },
          { n: 19, title: "Building & Testing", dur: "22:30", state: "locked" },
          { n: 20, title: "Deploying to Production", dur: "17:45", state: "locked" },
        ],
      },
    ],
    descriptions: {
      1: "In this lesson, you'll learn what React.js is, its key features, and why it is a popular JavaScript library for building modern web applications.",
      2: "Install every tool you need and set up your development environment step by step, so you are ready to build from lesson one.",
      3: "Understand how a typical React project is structured and what each folder and file is responsible for.",
      4: "Create, run and understand your very first React application — from the command to the browser.",
      5: "Write clean JSX and split your user interface into small, reusable components.",
      6: "Pass data between components with props and manage changing data with state.",
      7: "Respond to clicks, forms and user input by handling events the React way.",
      8: "Show or hide UI based on conditions using if-checks, ternaries and logical operators.",
      9: "Render lists of data safely with keys and learn the common pitfalls to avoid.",
      10: "Build controlled forms, validate input and submit data with confidence.",
    },
  },
};

export function getPlayerCourse(slug: string) {
  return playerCourses[slug];
}
