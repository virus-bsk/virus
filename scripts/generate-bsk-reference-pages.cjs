const fs = require("fs");
const path = require("path");

const outDir = "C:\\Users\\USER\\Downloads\\bsk-reference-pages";
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  ["roadmap", "90-Day Job Preparation Roadmap", "roadmap", "Follow a structured 90-day plan to land your next software engineering role.", "JavaScript"],
  ["java", "Java", "java", "Master Java fundamentals, OOP, multithreading, and advanced concepts.", "Java"],
  ["javascript", "JavaScript", "javascript", "Master JavaScript fundamentals, ES6+, async programming, and modern browser APIs.", "JavaScript"],
  ["reactjs", "ReactJS", "reactjs", "Build interactive user interfaces and single-page apps with React.", "React"],
  ["spring-boot", "Spring Boot", "spring-boot", "Build production-ready REST APIs and microservices with Spring Boot.", "Spring"],
  ["microservices", "Microservices", "microservices", "Design distributed systems with modern service patterns.", "Microservices"],
  ["kafka", "Apache Kafka", "kafka", "Master event streaming and real-time data pipelines.", "Kafka"],
  ["reactive", "Reactive Programming", "reactive-programming", "Build resilient, asynchronous data streams with reactive paradigms.", "Reactive"],
  ["dsa", "Data Structures & Algorithms", "dsa", "Learn efficient algorithms and problem-solving techniques.", "DSA"],
  ["system-design", "System Design", "system-design", "Plan scalable systems with reliability, performance and observability.", "System"],
  ["company", "Company-wise Interview Prep", "company-interview", "Prepare for top tech company interviews with tailored company-specific strategies.", "Interview"],
];

const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#050914;color:#dbe3f0;font-family:Inter,Segoe UI,Arial,sans-serif}
a{color:inherit;text-decoration:none}.container{width:min(1180px,calc(100% - 48px));margin:auto}
.nav{height:72px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(148,163,184,.12)}
.brand{display:flex;align-items:center;gap:10px}.logo{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,#1d4ed8,#4f7cff,#22d3ee);color:#fff;font-weight:800}
.brand b{display:block;font-size:16px;letter-spacing:.04em}.brand small{display:block;color:#94a3b8;font-size:10px}
.nav-links{display:flex;gap:8px}.nav-links a{padding:9px 13px;border-radius:10px;color:#94a3b8}.nav-links a:hover{background:#121b31;color:#fff}
.hero{padding:78px 0 70px;background:linear-gradient(rgba(148,163,184,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.055) 1px,transparent 1px),radial-gradient(circle at 20% 10%,rgba(79,124,255,.18),transparent 34rem);background-size:56px 56px,56px 56px,auto}
.breadcrumb{color:#94a3b8;font-size:13px;margin-bottom:28px}.breadcrumb span{color:#dbe3f0}
.hero-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:44px;align-items:center}.eyebrow{color:#4f7cff;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.1em}
h1{margin:10px 0 14px;font-size:56px;line-height:1.03;letter-spacing:-.04em}.hero p{color:#94a3b8;font-size:18px;line-height:1.65}
.actions{display:flex;gap:12px;margin-top:26px}.btn{height:48px;display:inline-flex;align-items:center;padding:0 20px;border:1px solid rgba(148,163,184,.22);border-radius:12px;font-weight:700}.btn.primary{background:#4f7cff;border-color:#4f7cff;color:#fff}
.overview{border:1px solid rgba(148,163,184,.14);border-radius:20px;background:rgba(13,20,38,.72);padding:24px}.overview h3{margin:0 0 18px}.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.stats div{padding:14px;border:1px solid rgba(148,163,184,.12);border-radius:12px}.stats b{display:block;font-size:24px;color:#8fb0ff}.stats small{color:#94a3b8}
.paths{padding:78px 0}.section-head{text-align:center;margin-bottom:36px}.section-head h2{font-size:38px;margin:12px 0}.section-head p{color:#94a3b8}.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.card{border:1px solid rgba(148,163,184,.14);border-radius:20px;background:rgba(13,20,38,.72);padding:24px}.card h3{margin:14px 0 8px}.card p{color:#94a3b8}.card ul{padding-left:18px;color:#94a3b8}.card .btn{margin-top:12px}
.syllabus{padding:78px 0}.modules{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.module{display:flex;gap:14px;padding:18px;border:1px solid rgba(148,163,184,.14);border-radius:14px;background:rgba(13,20,38,.72)}.module b{color:#4f7cff}.module span{color:#94a3b8}
footer{border-top:1px solid rgba(148,163,184,.12);padding:32px 0;color:#64748b}
@media(max-width:900px){.hero-grid,.cards,.modules{grid-template-columns:1fr}.hero{padding-top:60px}.container{width:min(1180px,calc(100% - 32px))}.nav-links{display:none}h1{font-size:44px}}
`;

function pageTemplate({ title, description, route, kind, icon }) {
  const isTopic = kind === "topic";
  const isCourse = kind === "course";
  const isInterview = kind === "interview";
  const h1 = isTopic ? title : isCourse ? `${title} Full Course` : `${title} Interview Q&A`;
  const subtitle = isTopic
    ? description
    : isCourse
      ? `Comprehensive ${title} concepts, examples, and hands-on lessons.`
      : `Practice ${title} interview questions with clear answers and code examples.`;
  const topLink = isTopic
    ? `<div class="actions"><a class="btn primary" href="${route}-course.html">Start the course →</a><a class="btn" href="${route}-interview.html">Interview Q&A</a></div>`
    : `<div class="actions"><a class="btn primary" href="/${route}">Back to ${title}</a></div>`;

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h1} — BSK Coding</title><style>${css}</style></head>
<body>
<header><div class="container nav"><a class="brand" href="index.html"><span class="logo">BSK</span><span><b>BSK CODING</b><small>Code. Learn. Grow.</small></span></a><nav class="nav-links"><a href="index.html">Home</a><a href="/${route}">Track</a><a href="https://topmate.io/venkatesh_bharath">1:1 Call</a></nav></div></header>
<main>
<section class="hero"><div class="container"><div class="breadcrumb"><a href="index.html">Home</a> / <span>${h1}</span></div><div class="hero-grid"><div><span class="eyebrow">${isTopic ? "Learning track" : isCourse ? "Full course" : "Interview preparation"}</span><h1>${h1}</h1><p>${subtitle}</p>${topLink}</div><aside class="overview"><h3>${isTopic ? "Track overview" : "Page overview"}</h3><div class="stats"><div><b>${isTopic ? "100%" : isCourse ? "35" : "100"}</b><small>${isTopic ? "Complete" : isCourse ? "Lessons" : "Questions"}</small></div><div><b>${isTopic ? "Free" : "3"}</b><small>${isTopic ? "Access" : isCourse ? "Levels" : "Levels"}</small></div></div></aside></div></div></section>
${isTopic ? `<section class="paths"><div class="container"><header class="section-head"><span class="eyebrow">Learning paths</span><h2>Choose Your Path</h2><p>Select a learning track to get started</p></header><div class="cards"><article class="card"><h3>${title} Full Course</h3><p>Comprehensive ${title} concepts, examples, and hands-on lessons.</p><ul><li>Structured modules</li><li>Beginner → Advanced</li><li>Video lessons and notes</li></ul><a class="btn primary" href="${route}-course.html">Start Learning →</a></article><article class="card"><h3>${title} Interview Q&A</h3><p>Practice ${title} interview questions with clear answers and examples.</p><ul><li>100 questions</li><li>Code examples</li><li>Multiple difficulty levels</li></ul><a class="btn primary" href="${route}-interview.html">Start Practicing →</a></article></div></div></section>` : ""}
<section class="syllabus"><div class="container"><header class="section-head"><span class="eyebrow">${isInterview ? "Interview modules" : "Syllabus"}</span><h2>${isInterview ? "Practice by topic" : "What you'll learn"}</h2></header><div class="modules">${[1,2,3,4,5,6].map((n)=>`<div class="module"><b>${String(n).padStart(2,"0")}</b><div>${isInterview ? "Interview Topic " : "Module "}${n}<br><span>${isInterview ? "Questions and explanations" : "Lessons and practice"}</span></div></div>`).join("")}</div></div></section>
</main><footer><div class="container">© 2026 BSK Coding. All rights reserved.</div></footer>
</body></html>`;
}

for (const [file, title, route, description, icon] of pages) {
  fs.writeFileSync(path.join(outDir, `${file}.html`), pageTemplate({ title, description, route, kind: "topic", icon }));
  fs.writeFileSync(path.join(outDir, `${file}-course.html`), pageTemplate({ title, description, route, kind: "course", icon }));
  fs.writeFileSync(path.join(outDir, `${file}-interview.html`), pageTemplate({ title, description, route, kind: "interview", icon }));
}

console.log(`Generated ${pages.length * 3} reference pages in ${outDir}`);
