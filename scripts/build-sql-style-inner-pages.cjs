const fs = require("fs");
const path = require("path");

const out = "public/reference-inner-pages";
fs.mkdirSync(out, { recursive: true });
const topicSource = fs.readFileSync("C:\\Users\\USER\\Downloads\\sql.html", "utf8");
const courseSource = fs.readFileSync("C:\\Users\\USER\\Downloads\\sql-course.html", "utf8");

const routes = {
  java: ["Java", "Master Java fundamentals, OOP, multithreading, and advanced concepts.", "/java"],
  javascript: ["JavaScript", "Master JavaScript fundamentals, ES6+, async programming, and modern browser APIs.", "/javascript"],
  reactjs: ["ReactJS", "Build interactive user interfaces and single-page apps with React.", "/reactjs"],
  "spring-boot": ["Spring Boot", "Build production-ready REST APIs and microservices with Spring Boot.", "/spring-boot"],
  microservices: ["Microservices", "Design distributed systems with modern service patterns.", "/microservices"],
  kafka: ["Apache Kafka", "Master event streaming and real-time data pipelines.", "/kafka"],
  reactive: ["Reactive Programming", "Build resilient, asynchronous data streams with reactive paradigms.", "/reactive-programming"],
  dsa: ["Data Structures & Algorithms", "Learn efficient algorithms and problem-solving techniques.", "/dsa"],
  "system-design": ["System Design", "Plan scalable systems with reliability, performance and observability.", "/system-design"],
  roadmap: ["90-Day Job Preparation Roadmap", "Follow a structured 90-day plan to land your next software engineering role.", "/roadmap"],
  company: ["Company-wise Interview Prep", "Prepare for top tech company interviews with tailored company-specific strategies.", "/company-interview"],
};

function bridge(html, route) {
  const script = `<script>(function(){function send(r){parent.postMessage({type:"bsk-reference-navigate",route:r},"*")}document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href")||"";if(h==="index.html"){a.addEventListener("click",function(e){e.preventDefault();send("/")})}if(h.indexOf("sql-course.html")===0){a.addEventListener("click",function(e){e.preventDefault();send("${route}/course")})}if(h.indexOf("sql-interview.html")===0){a.addEventListener("click",function(e){e.preventDefault();send("${route}/interview")})}})})();</script>`;
  return html.replace(/<\/body>/i, `${script}</body>`);
}

for (const [slug, [title, description, route] ] of Object.entries(routes)) {
  let topic = topicSource
    .replace(/SQL &amp; Databases/g, title)
    .replace(/SQL & Databases/g, title)
    .replace(/Master SQL fundamentals, database design, and interview preparation\./g, description);
  topic = topic.replace(/<title>[\s\S]*?<\/title>/, `<title>${title} — BSK Coding</title>`);
  fs.writeFileSync(path.join(out, `${slug}.html`), bridge(topic, route));

  let course = courseSource
    .replace(/SQL Full Course/g, `${title} Full Course`)
    .replace(/SQL &amp; Databases/g, title)
    .replace(/SQL & Databases/g, title);
  course = course.replace(/<title>[\s\S]*?<\/title>/, `<title>${title} Full Course — BSK Coding</title>`);
  fs.writeFileSync(path.join(out, `${slug}-course.html`), bridge(course, route));

  let interview = topic
    .replace(/Learning track/g, "Interview preparation")
    .replace(/Start the course/g, "Practice questions")
    .replace(/Interview Q&amp;A|Interview Q&A/g, "Interview Q&A");
  interview = interview.replace(/<title>[\s\S]*?<\/title>/, `<title>${title} Interview Q&A — BSK Coding</title>`);
  fs.writeFileSync(path.join(out, `${slug}-interview.html`), bridge(interview, route));
}
