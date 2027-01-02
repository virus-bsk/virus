const fs = require("fs");
const path = require("path");

const routes = {
  java: "/java",
  javascript: "/javascript",
  reactjs: "/reactjs",
  "spring-boot": "/spring-boot",
  microservices: "/microservices",
  kafka: "/kafka",
  reactive: "/reactive-programming",
  dsa: "/dsa",
  "system-design": "/system-design",
  roadmap: "/roadmap",
  company: "/company-interview",
};

const dir = "public/bsk-reference-pages";
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".html")) continue;
  const slug = file.replace(/-(course|interview)\.html$/, "").replace(/\.html$/, "");
  const route = routes[slug] || `/${slug}`;
  let html = fs.readFileSync(path.join(dir, file), "utf8");
  html = html.replace(/<script>\(function\(\)\{[\s\S]*?<\/script>/g, "");
  const bridge = `<script>(function(){function send(r){parent.postMessage({type:"bsk-reference-navigate",route:r},"*")}var route="${route}";document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href")||"";if(h==="index.html"){a.addEventListener("click",function(e){e.preventDefault();send("/")});return}if(h[0]==="/"){a.addEventListener("click",function(e){e.preventDefault();send(h)})}var m=h.match(/^(.+)-(course|interview)\\.html/);if(m){a.addEventListener("click",function(e){e.preventDefault();send(route+(m[2]==="course"?"/course":"/interview"))})}})})();</script>`;
  html = html.replace("</body>", `${bridge}</body>`);
  html = html.replace(/â†’/g, "→").replace(/Â©/g, "©");
  fs.writeFileSync(path.join(dir, file), html);
}
