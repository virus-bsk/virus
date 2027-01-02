const fs = require("fs");
const path = require("path");

const sample = fs.readFileSync(
  "C:\\Users\\USER\\Downloads\\sql.html",
  "utf8",
);
const outDir = "public/reference-inner-pages";
fs.mkdirSync(outDir, { recursive: true });

const dataRoot = "src/data";

function read(relative) {
  return fs.readFileSync(path.join(dataRoot, relative), "utf8");
}

function extractTitles(relative, json = false) {
  const text = read(relative);
  const regex = json
    ? /"title"\s*:\s*"([^"]+)"/g
    : /\btitle\s*:\s*"([^"]+)"/g;
  return [...text.matchAll(regex)].map((match) => match[1]);
}

function extractCategories(relative, json = false) {
  const text = read(relative);
  const regex = json
    ? /"category"\s*:\s*"([^"]+)"/g
    : /\bcategory\s*:\s*"([^"]+)"/g;
  return [
    ...new Set([...text.matchAll(regex)].map((match) => match[1])),
  ];
}

function extractVideoId(relative, index = 0) {
  const text = read(relative);
  const ids = [...text.matchAll(/videoLink\s*:\s*"[^"]*v=([^"&]+)[^"]*"/g)]
    .map((match) => match[1]);
  return ids[index] || "";
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const subjects = {
  java: {
    title: "Java",
    description:
      "Master Java fundamentals, OOP, multithreading, and advanced concepts.",
    route: "/java",
    courseCount: 69,
    courseUnit: "video lessons",
    questionCount: 100,
    courseData: "java/javaCourseVideos.js",
    courseJson: false,
    upNextIndex: 1,
    courseLabel: "Java Full Course",
    interviewLabel: "Java Interview Q&A",
    interviewPreview: [
      "Explain the main idea behind Java and WORA",
      "What are the main features of Java?",
      "Can you list non-object-oriented features?",
      "What is the Java Virtual Machine?",
    ],
  },
  javascript: {
    title: "JavaScript",
    description:
      "Master JavaScript fundamentals, ES6+, async programming, and modern browser APIs.",
    route: "/javascript",
    courseCount: 65,
    courseUnit: "concepts",
    questionCount: 100,
    courseData: "javascript/javascriptCourseConcepts.js",
    courseJson: true,
    upNextIndex: 0,
    courseLabel: "JavaScript Full Course",
    interviewLabel: "JavaScript Interview Q&A",
    interviewPreview: [
      "What is JavaScript?",
      "How do you include JavaScript?",
      "What is console.log and comments?",
      "What are JavaScript variables?",
    ],
  },
  reactjs: {
    title: "ReactJS",
    description:
      "Build interactive user interfaces and single-page apps with React.",
    route: "/reactjs",
    courseCount: 66,
    courseUnit: "concepts",
    questionCount: 100,
    courseData: "reactjs/reactjsCourseConcepts.js",
    courseJson: true,
    upNextIndex: 0,
    courseLabel: "ReactJS Full Course",
    interviewLabel: "ReactJS Interview Q&A",
    interviewPreview: [
      "What is React?",
      "What is JSX?",
      "What is ReactDOM?",
      "What are React components?",
    ],
  },
  "spring-boot": {
    title: "Spring Boot",
    description:
      "Build production-ready REST APIs and microservices with Spring Boot.",
    route: "/spring-boot",
    courseCount: 22,
    courseUnit: "video lessons",
    questionCount: 100,
    courseData: "spring-boot/springBootCourseVideos.js",
    courseJson: false,
    upNextIndex: 1,
    courseLabel: "Spring Boot Full Course",
    interviewLabel: "Spring Boot Interview Q&A",
    interviewPreview: [
      "What is Spring Boot?",
      "What is an API?",
      "REST vs SOAP",
      "Why use Spring Boot?",
    ],
  },
  microservices: {
    title: "Microservices",
    description:
      "Design distributed systems with modern service patterns.",
    route: "/microservices",
    courseCount: 18,
    courseUnit: "video lessons",
    questionCount: 60,
    courseData: "microservices/microservicesCourseVideos.js",
    courseJson: false,
    upNextIndex: 0,
    courseLabel: "Microservices Full Course",
    interviewLabel: "Microservices Interview Q&A",
    interviewPreview: [
      "Design an E-Commerce Order Management System",
      "How do you maintain consistency across services?",
      "How would you split a monolithic banking app?",
      "How do you decide when to split a microservice?",
    ],
  },
  kafka: {
    title: "Apache Kafka",
    description:
      "Master event streaming and real-time data pipelines.",
    route: "/kafka",
    courseCount: 6,
    courseUnit: "video lessons",
    questionCount: 99,
    courseData: "kafka/kafkaCourseVideos.js",
    courseJson: false,
    upNextIndex: 0,
    courseLabel: "Apache Kafka Full Course",
    interviewLabel: "Apache Kafka Interview Q&A",
    interviewPreview: [
      "What is Apache Kafka?",
      "Why do we use Kafka?",
      "What are the main Kafka components?",
      "What is a Kafka Broker?",
    ],
  },
  reactive: {
    title: "Reactive Programming",
    description:
      "Build resilient, asynchronous data streams with reactive paradigms.",
    route: "/reactive-programming",
    courseCount: 60,
    courseUnit: "concepts",
    questionCount: 100,
    courseData: "reactive-programming/reactiveProgrammingCourseConcepts.js",
    courseJson: false,
    upNextIndex: 0,
    courseLabel: "Reactive Programming Full Course",
    interviewLabel: "Reactive Programming Interview Q&A",
    interviewPreview: [
      "What is Reactive Programming?",
      "What is Project Reactor?",
      "What is backpressure?",
      "What is Spring WebFlux?",
    ],
  },
  sql: {
    title: "SQL & Databases",
    description:
      "Master SQL fundamentals, database design, and interview preparation.",
    route: "/sql",
    courseCount: 35,
    courseUnit: "video lessons",
    questionCount: 100,
    courseData: "sql/sqlCourseVideos.js",
    courseJson: false,
    upNextIndex: 0,
    courseLabel: "SQL Full Course",
    interviewLabel: "SQL Interview Q&A",
    interviewPreview: [
      "What is SQL?",
      "What are the different types of SQL statements?",
      "What is a primary key?",
      "What is a foreign key?",
    ],
  },
  dsa: {
    title: "Data Structures & Algorithms",
    description:
      "Learn efficient algorithms and problem-solving techniques.",
    route: "/dsa",
    courseCount: 39,
    courseUnit: "video lessons",
    questionCount: 0,
    courseData: "dsa/dsaCourseVideos.js",
    courseJson: false,
    upNextIndex: 0,
    courseLabel: "DSA Full Course",
    interviewLabel: "LeetCode Practice",
    interviewPreview: ["Arrays", "Linked Lists", "Trees & Binary Trees", "Graphs"],
    secondRoute: "/dsa/leetcode",
  },
};

function heroTitle(subject) {
  if (subject.title === "SQL & Databases") {
    return 'SQL &amp; <span class="text-gradient">Databases</span>';
  }
  if (subject.title === "Spring Boot") {
    return 'Spring <span class="text-gradient">Boot</span>';
  }
  if (subject.title === "ReactJS") {
    return 'React<span class="text-gradient">JS</span>';
  }
  if (subject.title === "JavaScript") {
    return 'Java<span class="text-gradient">Script</span>';
  }
  if (subject.title === "Apache Kafka") {
    return 'Apache <span class="text-gradient">Kafka</span>';
  }
  if (subject.title === "Reactive Programming") {
    return 'Reactive <span class="text-gradient">Programming</span>';
  }
  if (subject.title === "Data Structures & Algorithms") {
    return 'Data Structures &amp; <span class="text-gradient">Algorithms</span>';
  }
  return `<span class="text-gradient">${escapeHtml(subject.title)}</span>`;
}

function courseArticle(subject, titles) {
  const preview = titles.slice(0, 5);
  const previewHtml = preview
    .map(
      (title, index) =>
        `<li><span class="n">${subject.route === "/dsa" ? `D${index + 1}` : subject.courseUnit === "concepts" ? `C${index + 1}` : `Day ${index + 1}`}</span><span class="t">${escapeHtml(title)}</span><svg class="ico" aria-hidden="true"><use href="#i-play" /></svg></li>`,
    )
    .join("");
  const more = Math.max(0, subject.courseCount - preview.length);
  return `<article class="path" style="--tint:#38bdf8">
            <div class="path-top"><span class="path-icon"><svg class="ico" aria-hidden="true"><use href="#i-video" /></svg></span><span class="badge">Course</span></div>
            <h3>${escapeHtml(subject.courseLabel)}</h3>
            <p>Comprehensive ${escapeHtml(subject.title)} concepts, examples, and hands-on lessons</p>
            <ul class="path-meta">
              <li><svg class="ico" aria-hidden="true"><use href="#i-video" /></svg>${subject.courseCount} ${subject.courseUnit}</li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-layers" /></svg>${subject.moduleCount} modules</li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-chart" /></svg>Beginner → Advanced</li>
            </ul>
            <ol class="preview">${previewHtml}<li class="more">+ ${more} more lessons</li></ol>
            <a class="btn btn-primary" href="sql-course.html">Start Learning <svg class="ico arrow" aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </article>`;
}

function interviewArticle(subject) {
  const isDsa = subject.route === "/dsa";
  const questionText = isDsa
    ? "Practice coding problems"
    : `${subject.questionCount} questions`;
  const preview = subject.interviewPreview || [
    `What is ${subject.title}?`,
    `Why use ${subject.title}?`,
    `Core ${subject.title} concepts`,
    `Advanced ${subject.title} patterns`,
  ];
  const previewHtml = preview
    .map(
      (title, index) =>
        `<li><span class="n">${isDsa ? `P${index + 1}` : `Q${index + 1}`}</span><span class="t">${escapeHtml(title)}</span><svg class="ico" aria-hidden="true"><use href="#i-chevron" /></svg></li>`,
    )
    .join("");
  const href = isDsa ? "dsa-leetcode.html" : "sql-interview.html";
  return `<article class="path" style="--tint:#a78bfa">
            <div class="path-top"><span class="path-icon"><svg class="ico" aria-hidden="true"><use href="#i-chat-code" /></svg></span><span class="badge">${isDsa ? "Practice" : "100+ Questions"}</span></div>
            <h3>${escapeHtml(subject.interviewLabel)}</h3>
            <p>${isDsa ? "Practice DSA problems with structured topic-wise learning." : `Practice ${escapeHtml(subject.title)} interview questions with clear answers and examples`}</p>
            <ul class="path-meta">
              <li><svg class="ico" aria-hidden="true"><use href="#i-help" /></svg>${questionText}</li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-chart" /></svg>${isDsa ? "Multiple topics" : "3 levels"}</li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-code" /></svg>${isDsa ? "Coding problems" : "Code examples"}</li>
            </ul>
            <ol class="preview">${previewHtml}<li class="more">${isDsa ? "+ more problems" : `+ ${Math.max(0, subject.questionCount - preview.length)} more questions`}</li></ol>
            <a class="btn btn-primary" href="${href}">${isDsa ? "Start Practicing" : "Start Practicing"} <svg class="ico arrow" aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </article>`;
}

function modulesHtml(subject) {
  const categories = subject.categories;
  return categories
    .map(
      (category, index) =>
        `<li><a class="module-card" href="sql-course.html#m-${index + 1}"><span class="mc-n">${String(index + 1).padStart(2, "0")}</span><span class="mc-t">${escapeHtml(category)}</span><span class="mc-m">${subject.courseCount} ${subject.courseUnit}</span></a></li>`,
    )
    .join("");
}

function bridgeScript(subject) {
  return `<script>
(function(){
  function send(route){parent.postMessage({type:"bsk-reference-navigate",route:route},"*")}
  function routeFor(href){
    if(href==="index.html")return "/";
    if(href==="sql-course.html"||href.indexOf("sql-course.html")===0)return "${subject.route}/course";
    if(href==="sql-interview.html"||href.indexOf("sql-interview.html")===0)return "${subject.route}/interview";
    if(href==="dsa-leetcode.html")return "/dsa/leetcode";
    if(href==="#about")return "/about";
    if(href==="#contact")return "/contact";
    if(href==="#one-on-one-call")return "https://topmate.io/venkatesh_bharath";
    if(href==="#youtube")return "https://www.youtube.com/@bskcoding";
    if(href==="#login")return "/login";
    if(href==="#register")return "/register";
    if(href==="#profile")return "/profile";
    return null;
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]");
    if(!a)return;
    var href=a.getAttribute("href")||"";
    if(href==="#logout"){e.preventDefault();parent.postMessage({type:"bsk-reference-logout"},"*");return}
    var route=routeFor(href);
    if(!route)return;
    e.preventDefault();
    send(route);
  });
  window.addEventListener("message",function(e){
    if(e.data?.type!== "bsk-reference-state")return;
    var auth=e.data.auth;
    document.querySelectorAll('[data-auth="login"]').forEach(function(a){
      if(auth?.loggedIn){a.textContent=auth.user?.name||"Profile";a.setAttribute("href","#profile")}else{a.textContent="Login";a.setAttribute("href","#login")}
    });
    document.querySelectorAll('[data-auth="register"]').forEach(function(a){
      if(auth?.loggedIn){a.textContent="Logout";a.setAttribute("href","#logout")}else{a.textContent="Register";a.setAttribute("href","#register")}
    });
  });
})();
</script>`;
}

function build(subject) {
  const titles = extractTitles(subject.courseData, subject.courseJson);
  const categories = extractCategories(subject.courseData, subject.courseJson);
  subject.categories = categories.length ? categories : ["Basics", "Core Concepts", "Advanced"];
  subject.moduleCount = subject.categories.length;
  const upNext = titles[subject.upNextIndex] || titles[0];
  const videoId = extractVideoId(subject.courseData, subject.upNextIndex);
  const thumb = videoId
    ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
    : "/bsk.png";

  let html = sample;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(subject.title)} — BSK Coding</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/i,
    `<meta name="description" content="${escapeHtml(subject.description)}" />`,
  );
  html = html.replace(
    /<nav class="crumbs" aria-label="Breadcrumb">[\s\S]*?<\/nav>/i,
    `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="index.html"><svg class="ico" aria-hidden="true"><use href="#i-home" /></svg>Home</a></li><li><span aria-current="page">${escapeHtml(subject.title)}</span></li></ol></nav>`,
  );
  html = html.replace(
    /<h1>SQL &amp; <span class="text-gradient">Databases<\/span><\/h1>/i,
    `<h1>${heroTitle(subject)}</h1>`,
  );
  html = html.replace(
    /<p class="ph-lead">[\s\S]*?<\/p>/i,
    `<p class="ph-lead">${escapeHtml(subject.description)}</p>`,
  );
  html = html.replace(
    /<ul class="chips">[\s\S]*?<\/ul>/i,
    `<ul class="chips"><li class="chip ok"><svg class="ico" aria-hidden="true"><use href="#i-check" /></svg>100% Complete</li><li class="chip"><svg class="ico" aria-hidden="true"><use href="#i-video" /></svg>${subject.courseCount} ${subject.courseUnit}</li><li class="chip"><svg class="ico" aria-hidden="true"><use href="#i-chat-code" /></svg>${subject.questionCount || "Practice"} interview Q&amp;A</li><li class="chip"><svg class="ico" aria-hidden="true"><use href="#i-zap" /></svg>Free</li></ul>`,
  );
  html = html.replace(
    /<div class="ov-stats">[\s\S]*?\n            <\/div>\n            <a class="up-next"/i,
    `<div class="ov-stats"><div class="ov-stat"><b>${subject.courseCount}</b><span>${subject.courseUnit === "concepts" ? "Concepts" : "Video lessons"}</span></div><div class="ov-stat"><b>${subject.moduleCount}</b><span>Modules</span></div><div class="ov-stat"><b>${subject.questionCount || "Practice"}</b><span>Interview questions</span></div><div class="ov-stat"><b>3</b><span>Difficulty levels</span></div></div>\n            <a class="up-next"`,
  );
  html = html.replace(
    /<a class="up-next" href="sql-course\.html#day-1">[\s\S]*?<\/a>/i,
    `<a class="up-next" href="sql-course.html#day-1"><span class="thumb"><img src="${thumb}" alt="" loading="lazy" decoding="async" /><span class="play"><svg class="ico" aria-hidden="true"><use href="#i-play" /></svg></span></span><span><span class="un-k">Up next · Lesson ${subject.upNextIndex + 1}</span><span class="un-t">${escapeHtml(upNext)}</span><span class="un-m">${subject.courseUnit === "concepts" ? "Course · Concepts + examples" : "Course · Video + notes"}</span></span></a>`,
  );
  html = html.replace(
    /<article class="path" style="--tint:#38bdf8">[\s\S]*?<\/article>/i,
    courseArticle(subject, titles),
  );
  html = html.replace(
    /<article class="path" style="--tint:#a78bfa">[\s\S]*?<\/article>/i,
    interviewArticle(subject),
  );
  html = html.replace(
    /<p>10 modules · 35 lessons, from your first SELECT to transactions and permissions<\/p>/i,
    `<p>${subject.moduleCount} modules · ${subject.courseCount} ${subject.courseUnit}, from fundamentals to advanced concepts</p>`,
  );
  html = html.replace(
    /<ol class="modules">[\s\S]*?<\/ol>/i,
    `<ol class="modules">${modulesHtml(subject)}</ol>`,
  );
  html = html.replace(
    /<a class="btn btn-ghost" href="#login">Login<\/a>/g,
    '<a class="btn btn-ghost" href="#login" data-auth="login">Login</a>',
  );
  html = html.replace(
    /<a class="btn btn-primary" href="#register">Register<\/a>/g,
    '<a class="btn btn-primary" href="#register" data-auth="register">Register</a>',
  );
  html = html.replace(
    /<li><a href="#login">Login<\/a><\/li>/g,
    '<li><a href="#login" data-auth="login">Login</a></li>',
  );
  html = html.replace(
    /<li><a href="#register">Register<\/a><\/li>/g,
    '<li><a href="#register" data-auth="register">Register</a></li>',
  );
  html = html.replace(/<\/body>\s*<\/html>\s*$/i, `${bridgeScript(subject)}</body>\n</html>`);
  return html;
}

for (const [slug, subject] of Object.entries(subjects)) {
  subject.slug = slug;
  const html = build(subject);
  const out = slug === "sql"
    ? "public/sql-reference.html"
    : path.join(outDir, `${slug}.html`);
  fs.writeFileSync(out, html);
}

console.log(`Generated ${Object.keys(subjects).length} exact overview reference pages`);
