import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { kafkaCourseVideos } from "../../data/kafka/kafkaCourseVideos";

export default function KafkaCourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="Apache Kafka Full Course"
        subtitle="Kafka fundamentals, event streaming, producers, consumers, CLI, and Spring Boot integration."
        backRoute="/kafka"
        backLabel="Kafka"
        items={kafkaCourseVideos}
        interviewRoute="/kafka/interview"
        interviewLabel="Practice Interview Q&A"
      />
      <SQLCourseFooter />
    </>
  );
}
