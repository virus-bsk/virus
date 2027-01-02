import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import VideoPlayerModal from "../components/VideoPlayerModal";
import "../topics/sql/SQLCourseExact.css";
import "./CoursePageExact.css";

const getVideoId = (url) =>
  url?.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]{11})/)?.[1];

const cleanTitle = (title) =>
  title?.replace(/\s+-\s+Day\s+\d+\s*$/i, "") || "";

function ConceptModal({ concept, onClose }) {
  useEffect(() => {
    if (!concept) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [concept, onClose]);

  if (!concept) return null;

  return (
    <div className="course-exact-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="course-exact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-exact-concept-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header>
          <div>
            <span>{concept.category}</span>
            <h2 id="course-exact-concept-title">{concept.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close concept">×</button>
        </header>
        <div className="course-exact-modal-body">
          <p>{concept.description}</p>
          {concept.why && <><h3>Why</h3><p>{concept.why}</p></>}
          {concept.when && <><h3>When</h3><p>{concept.when}</p></>}
          {concept.code && <><h3>Example</h3><pre><code>{concept.code}</code></pre></>}
        </div>
      </section>
    </div>
  );
}

export default function CoursePageExact({
  courseTitle,
  subtitle,
  backRoute,
  backLabel,
  items,
  itemKind = "video",
  interviewRoute,
  interviewLabel = "Practice Interview Q&A",
  promoText,
  endDescription,
  startLabel,
  moduleOrder,
}) {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const conceptCourse = itemKind === "concept";

  const categories = useMemo(() => {
    const ordered = [];
    const source = moduleOrder?.length ? moduleOrder : items.map((item) => item.category);
    for (const category of source) {
      if (items.some((item) => item.category === category) && !ordered.includes(category)) {
        ordered.push(category);
      }
    }
    for (const item of items) {
      if (!ordered.includes(item.category)) ordered.push(item.category);
    }
    return ordered;
  }, [items, moduleOrder]);

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const categoryMatches = categoryFilter === "all" || item.category === categoryFilter;
      const searchMatches =
        !query ||
        `${item.title} ${item.description} ${item.category} ${item.level || ""}`
          .toLowerCase()
          .includes(query);
      return categoryMatches && searchMatches;
    });
  }, [categoryFilter, items, search]);

  const modules = useMemo(
    () =>
      categories
        .map((category) => ({
          id: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          category,
          lessons: visibleItems
            .map((item, index) => ({ item, index }))
            .filter(({ item }) => item.category === category),
        }))
        .filter((module) => module.lessons.length),
    [categories, visibleItems],
  );

  const openItem = (item) => {
    if (itemKind === "video") setSelectedVideo(item);
    else setSelectedConcept(item);
  };

  const firstItem = items[0];
  const countLabel = conceptCourse ? "concepts" : "lessons";

  return (
    <div className="sql-course-exact">
      <section className="sql-exact-hero">
        <div className="sql-exact-container">
          <nav className="sql-exact-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            <Link to={backRoute}>{backLabel}</Link><span>/</span>
            <span>{courseTitle}</span>
          </nav>
          <div className="sql-exact-hero-grid">
            <div>
              <div className="sql-exact-title-row">
                <span className="sql-exact-icon" aria-hidden="true">▶</span>
                <div>
                  <span className="sql-exact-kicker">{backLabel} · Course</span>
                  <h1>{courseTitle}</h1>
                </div>
              </div>
              <p className="sql-exact-lead">{subtitle}</p>
              <ul className="sql-exact-chips">
                <li className="ok">✓ Beginner friendly</li>
                <li>▶ {items.length} {countLabel}</li>
                <li>▦ {categories.length} modules</li>
                <li>⚡ Free</li>
              </ul>
            </div>
            <aside className="sql-exact-start-panel" aria-label="Start the course">
              {itemKind === "video" ? (
                <button type="button" className="sql-exact-preview" onClick={() => openItem(firstItem)}>
                  <img src={`https://i.ytimg.com/vi/${getVideoId(firstItem.videoLink)}/hqdefault.jpg`} alt="" />
                  <span>Day 1</span><b aria-hidden="true">▶</b>
                </button>
              ) : (
                <button type="button" className="sql-exact-preview course-exact-concept-preview" onClick={() => openItem(firstItem)}>
                  <span>Concept 01</span>
                  <strong>{firstItem.title}</strong>
                  <b aria-hidden="true">→</b>
                </button>
              )}
              <div className="sql-exact-start-body">
                <div className="sql-exact-price"><b>Free</b><span>Full access · No sign-up</span></div>
                <button type="button" className="sql-exact-btn primary" onClick={() => openItem(firstItem)}>
                  ▶ {startLabel || (itemKind === "video" ? "Start Day 1" : "Start Concept 1")}
                </button>
                {interviewRoute && <Link className="sql-exact-btn" to={interviewRoute}>{interviewLabel}</Link>}
                <p>This course includes</p>
                <ul>
                  <li>✓ {items.length} {countLabel}</li>
                  <li>✓ Simple explanations for every item</li>
                  <li>✓ {categories.length} modules, basics to advanced</li>
                  <li>✓ Learn at your own pace</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sql-exact-curriculum" id="curriculum">
        <div className="sql-exact-container sql-exact-layout">
          <aside className="sql-exact-sidebar">
            <nav aria-label="Course modules">
              <span>Course content</span>
              {conceptCourse && (
                <div className="course-exact-search">
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search concepts" aria-label="Search concepts" />
                  <button type="button" className={categoryFilter === "all" ? "active" : ""} onClick={() => setCategoryFilter("all")}>All</button>
                  {categories.map((category) => (
                    <button key={category} type="button" className={categoryFilter === category ? "active" : ""} onClick={() => setCategoryFilter(category)}>{category}</button>
                  ))}
                </div>
              )}
              <ol>
                {modules.map((module, index) => (
                  <li key={module.id}>
                    <a href={`#${module.id}`} onClick={() => conceptCourse && setCategoryFilter(module.category)}>
                      <b>{String(index + 1).padStart(2, "0")}</b>
                      <span>{module.category}</span>
                      <em>{module.lessons.length}</em>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {interviewRoute && (
              <Link className="sql-exact-promo" to={interviewRoute}>
                <svg className="sql-exact-promo-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" />
                  <path d="m10 7.5-2.5 2.5 2.5 2.5M14 7.5l2.5 2.5-2.5 2.5" />
                </svg>
                <strong>Interview ready?</strong>
                <span>{promoText || `${interviewLabel} with answers.`}</span>
                <em>
                  Start practicing
                  <svg className="sql-exact-promo-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </em>
              </Link>
            )}
          </aside>
          <div className="sql-exact-content">
            {modules.map((module, moduleIndex) => (
              <section className="sql-exact-module" id={module.id} key={module.id}>
                <header>
                  <div><span>Module {String(moduleIndex + 1).padStart(2, "0")}</span><h2>{module.category}</h2></div>
                  <span>{module.lessons.length} item{module.lessons.length > 1 ? "s" : ""}</span>
                </header>
                <div className="sql-exact-lessons">
                  {module.lessons.map(({ item, index }) => (
                    <button type="button" className="sql-exact-lesson" key={item.videoLink || item.id || index} onClick={() => openItem(item)}>
                      {itemKind === "video" ? (
                        <span className="sql-exact-thumb">
                          <img src={`https://i.ytimg.com/vi/${getVideoId(item.videoLink)}/hqdefault.jpg`} alt="" loading="lazy" />
                          <span>Day {index + 1}</span><b aria-hidden="true">▶</b>
                        </span>
                      ) : (
                        <span className="sql-exact-thumb course-exact-concept-thumb">
                          <span>Concept {String(item.id).padStart(2, "0")}</span>
                          <strong>{item.level}</strong><b aria-hidden="true">→</b>
                        </span>
                      )}
                      <span className="sql-exact-lesson-body">
                        <strong>{itemKind === "video" ? cleanTitle(item.title) : item.title}</strong>
                        <span>{item.description}</span>
                        <em><span>{itemKind === "video" ? "▶ Video + notes" : `• ${item.level}`}</span><span>{itemKind === "video" ? "Open lesson →" : "Open concept →"}</span></em>
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
            {interviewRoute && (
              <div className="sql-exact-end-cta">
                <div><h2>Finished the course?</h2><p>{endDescription || `${interviewLabel} with 100 real questions.`}</p></div>
                <div className="sql-exact-end-actions">
                  <Link className="sql-exact-btn primary" to={interviewRoute}>{interviewLabel} →</Link>
                  <Link className="sql-exact-btn" to={backRoute}>Back to track</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <VideoPlayerModal isOpen={Boolean(selectedVideo)} onClose={() => setSelectedVideo(null)} videoUrl={selectedVideo?.videoLink || ""} title={selectedVideo ? cleanTitle(selectedVideo.title) : "Lecture"} description={selectedVideo?.description || ""} />
      <ConceptModal concept={selectedConcept} onClose={() => setSelectedConcept(null)} />
    </div>
  );
}
