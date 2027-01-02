import CodingQuestionsGrid from "../components/CodingQuestionsGrid";
import ReferenceChrome from "../components/ReferenceChrome";
import "./JavaCodingQuestions.css";

function JavaCodingQuestions() {
  return (
    <ReferenceChrome>
    <main className="java-coding-page">
      <CodingQuestionsGrid />
    </main>
    </ReferenceChrome>
  );
}

export default JavaCodingQuestions;
