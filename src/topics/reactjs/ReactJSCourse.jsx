import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { reactjsCourseConcepts } from "../../data/reactjs/reactjsCourseConcepts";

export default function ReactJSCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Complete ReactJS"
        subtitle="React concepts from components and JSX to hooks, routing, state, and advanced patterns."
        backRoute="/reactjs"
        backLabel="ReactJS"
        items={reactjsCourseConcepts}
        itemKind="concept"
        interviewRoute="/reactjs/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
