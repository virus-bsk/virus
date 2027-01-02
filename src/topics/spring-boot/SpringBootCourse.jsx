import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { springBootCourseVideos } from "../../data/spring-boot/springBootCourseVideos";

export default function SpringBootCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="API Development with Spring Boot 2025"
        subtitle="REST API development from fundamentals to CRUD, validation, exceptions, Swagger, logging, and testing."
        backRoute="/spring-boot"
        backLabel="Spring Boot"
        items={springBootCourseVideos}
        interviewRoute="/spring-boot/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
