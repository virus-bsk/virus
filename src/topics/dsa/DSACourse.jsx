import CoursePageExact from "../CoursePageExact";
import { SQLCourseHeader, SQLCourseFooter } from "../sql/SQLCourseChrome";
import { dsaCourseVideos } from "../../data/dsa/dsaCourseVideos";

export default function DSACourse() {
  return (
    <>
      <SQLCourseHeader />
      <CoursePageExact
        courseTitle="DSA Full Course"
        subtitle="Data Structures and Algorithms from basic concepts to advanced problem solving."
        backRoute="/dsa"
        backLabel="Data Structures & Algorithms"
        items={dsaCourseVideos}
        interviewRoute="/dsa/leetcode"
        interviewLabel="Practice Leetcode"
        promoText="Practice Leetcode problems."
        endDescription="Practice Leetcode problems."
      />
      <SQLCourseFooter />
    </>
  );
}
