import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { reactiveProgrammingCourseConcepts } from "../../data/reactive-programming/reactiveProgrammingCourseConcepts";

export default function ReactiveProgrammingCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Complete Reactive Programming"
        subtitle="Reactive Spring Boot concepts from WebFlux and Reactor to R2DBC, streams, resilience, and deployment."
        backRoute="/reactive-programming"
        backLabel="Reactive Programming"
        items={reactiveProgrammingCourseConcepts}
        itemKind="concept"
        interviewRoute="/reactive-programming/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
