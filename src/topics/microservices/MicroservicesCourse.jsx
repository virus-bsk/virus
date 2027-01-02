import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { microservicesCourseVideos } from "../../data/microservices/microservicesCourseVideos";

export default function MicroservicesCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Microservices with Spring Boot & Apache Kafka"
        subtitle="Microservices architecture from monoliths to discovery, gateways, communication, resilience, and Kafka."
        backRoute="/microservices"
        backLabel="Microservices"
        items={microservicesCourseVideos}
        interviewRoute="/microservices/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
