import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { javaCourseVideos } from "../../data/java/javaCourseVideos";

export default function JavaCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Java Full Course - Programming & OOPs"
        subtitle="Core Java from absolute basics to Object-Oriented Programming, with theory, examples, and practice."
        backRoute="/java"
        backLabel="Java"
        items={javaCourseVideos}
        interviewRoute="/java/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
