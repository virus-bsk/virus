import SQLCourseExact from "./SQLCourseExact";
import { SQLCourseHeader, SQLCourseFooter } from "./SQLCourseChrome";

export default function SQLCourse() {
  return (
    <>
      <SQLCourseHeader />
      <SQLCourseExact />
      <SQLCourseFooter />
    </>
  );
}
