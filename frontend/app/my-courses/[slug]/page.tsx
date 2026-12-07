import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoursePlayer } from "./CoursePlayer";
import { getPlayerCourse, playerCourses } from "./playerData";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(playerCourses).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = getPlayerCourse(slug);
  return {
    title: course
      ? `${course.titleMain} ${course.titleAccent} | Ummat IT House`
      : "My IT Courses | Ummat IT House",
    description: course?.subtitle,
  };
}

export default async function MyCoursePage({ params }: Params) {
  const { slug } = await params;
  const course = getPlayerCourse(slug);

  if (!course) notFound();

  return <CoursePlayer course={course} />;
}
