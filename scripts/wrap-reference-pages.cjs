const fs = require("fs");

const pages = {
  "src/topics/java/JavaTopics.jsx": ["java", "topic"],
  "src/topics/java/JavaCourse.jsx": ["java", "course"],
  "src/topics/java/JavaInterview.jsx": ["java", "interview"],
  "src/topics/javascript/JavaScriptTopics.jsx": ["javascript", "topic"],
  "src/topics/javascript/JavaScriptCourse.jsx": ["javascript", "course"],
  "src/topics/javascript/JavaScriptInterview.jsx": ["javascript", "interview"],
  "src/topics/reactjs/ReactJSTopics.jsx": ["reactjs", "topic"],
  "src/topics/reactjs/ReactJSCourse.jsx": ["reactjs", "course"],
  "src/topics/reactjs/ReactJSInterview.jsx": ["reactjs", "interview"],
  "src/topics/spring-boot/SpringBootTopics.jsx": ["spring-boot", "topic"],
  "src/topics/spring-boot/SpringBootCourse.jsx": ["spring-boot", "course"],
  "src/topics/spring-boot/SpringBootInterview.jsx": ["spring-boot", "interview"],
  "src/topics/microservices/MicroservicesTopics.jsx": ["microservices", "topic"],
  "src/topics/microservices/MicroservicesCourse.jsx": ["microservices", "course"],
  "src/topics/microservices/MicroservicesInterview.jsx": ["microservices", "interview"],
  "src/topics/kafka/KafkaTopics.jsx": ["kafka", "topic"],
  "src/topics/kafka/KafkaCourse.jsx": ["kafka", "course"],
  "src/topics/kafka/KafkaInterview.jsx": ["kafka", "interview"],
  "src/topics/reactive-programming/ReactiveProgrammingTopics.jsx": ["reactive", "topic"],
  "src/topics/reactive-programming/ReactiveProgrammingCourse.jsx": ["reactive", "course"],
  "src/topics/reactive-programming/ReactiveProgrammingInterview.jsx": ["reactive", "interview"],
  "src/topics/dsa/DSATopics.jsx": ["dsa", "topic"],
  "src/topics/dsa/DSACourse.jsx": ["dsa", "course"],
  "src/topics/90-day-job-roadmap/Roadmap90Day.jsx": ["roadmap", "topic"],
  "src/pages/SystemDesign.jsx": ["system-design", "topic"],
};

for (const [file, [slug, kind]] of Object.entries(pages)) {
  const importPath = file.startsWith("src/pages/")
    ? "../components/ReferenceInnerFrame"
    : "../../components/ReferenceInnerFrame";
  fs.writeFileSync(
    file,
    `import ReferenceInnerFrame from "${importPath}";\n\nexport default function ReferencePage() {\n  return <ReferenceInnerFrame slug="${slug}" kind="${kind}" />;\n}\n`,
  );
}
