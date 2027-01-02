import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { javascriptCourseConcepts } from "../../data/javascript/javascriptCourseConcepts";

export default function JavaScriptCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Complete JavaScript"
        subtitle="Essential JavaScript concepts from beginner fundamentals to advanced browser and language features."
        backRoute="/javascript"
        backLabel="JavaScript"
        items={javascriptCourseConcepts}
        itemKind="concept"
        interviewRoute="/javascript/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
