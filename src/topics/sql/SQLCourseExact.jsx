import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import VideoPlayerModal from "../../components/VideoPlayerModal";
import { sqlCourseVideos } from "../../data/sql/sqlCourseVideos";
import "./SQLCourseExact.css";

const MODULE_ORDER = [
  "Basics",
  "Special Operators",
  "Functions",
  "Group By & Having",
  "Subqueries",
  "Sorting & Limiting",
  "Joins",
  "DDL",
  "DML",
  "TCL & DCL",
];

const getVideoId = (url) =>
  url.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]{11})/)?.[1];

const cleanTitle = (title) => title.replace(/\s+-\s+Day\s+\d+\s*$/i, "");

export default function SQLCourseExact() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const modules = useMemo(
    () =>
      MODULE_ORDER.map((category) => ({
        id: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        category,
        lessons: sqlCourseVideos
          .map((video, index) => ({ video, index }))
          .filter(({ video }) => video.category === category),
      })),
    [],
  );

  const openVideo = (video) => setSelectedVideo(video);
  const closeVideo = () => setSelectedVideo(null);

  return (
    <div className="sql-course-exact sql-course-exact-sql">
      <section className="sql-exact-hero">
        <div className="sql-exact-container">
          <nav className="sql-exact-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/sql">SQL &amp; Databases</Link>
            <span>/</span>
            <span>SQL &amp; Databases Course</span>
          </nav>
          <div className="sql-exact-hero-grid">
            <div>
              <div className="sql-exact-title-row">
                <span className="sql-exact-icon" aria-hidden="true">▶</span>
                <div>
                  <span className="sql-exact-kicker">SQL &amp; Databases · Course</span>
                  <h1>SQL Full Course</h1>
                </div>
              </div>
              <p className="sql-exact-lead">
                35 day-by-day lessons covering SQL from basics to advanced.
                Click any lesson to read the simple explanation and watch the
                video — perfect for beginners and interview prep.
              </p>
              <ul className="sql-exact-chips">
                <li className="ok">✓ Beginner friendly</li>
                <li>▶ 35 lessons</li>
                <li>▦ 10 modules</li>
                <li>⚡ Free</li>
              </ul>
            </div>
            <aside className="sql-exact-start-panel" aria-label="Start the course">
              <button
                type="button"
                className="sql-exact-preview"
                onClick={() => openVideo(sqlCourseVideos[0])}
              >
                <img
                  src={`https://i.ytimg.com/vi/${getVideoId(sqlCourseVideos[0].videoLink)}/hqdefault.jpg`}
                  alt=""
                />
                <span>Day 1</span>
                <b aria-hidden="true">▶</b>
              </button>
              <div className="sql-exact-start-body">
                <div className="sql-exact-price">
                  <b>Free</b>
                  <span>Full access · No sign-up</span>
                </div>
                <button
                  type="button"
                  className="sql-exact-btn primary"
                  onClick={() => openVideo(sqlCourseVideos[0])}
                >
                  ▶ Start Day 1
                </button>
                <Link className="sql-exact-btn" to="/sql/interview">
                  Practice Interview Q&amp;A
                </Link>
                <p>This course includes</p>
                <ul>
                  <li>✓ 35 on-demand video lessons</li>
                  <li>✓ Simple notes for every lesson</li>
                  <li>✓ 10 modules, basics to advanced</li>
                  <li>✓ Interview questions to practice</li>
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
              <ol>
                {modules.map((module, index) => (
                  <li key={module.id}>
                    <a href={`#${module.id}`}>
                      <b>{String(index + 1).padStart(2, "0")}</b>
                      <span>{module.category}</span>
                      <em>{module.lessons.length}</em>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <Link className="sql-exact-promo" to="/sql/interview">
              <svg
                className="sql-exact-promo-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" />
                <path d="m10 7.5-2.5 2.5 2.5 2.5M14 7.5l2.5 2.5-2.5 2.5" />
              </svg>
              <strong>Interview ready?</strong>
              <span>Practice 100 SQL interview questions with answers.</span>
              <em>
                Start practicing
                <svg
                  className="sql-exact-promo-arrow"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </em>
            </Link>
          </aside>

          <div className="sql-exact-content">
            {modules.map((module, moduleIndex) => (
              <section
                className="sql-exact-module"
                id={module.id}
                key={module.id}
                aria-labelledby={`${module.id}-title`}
              >
                <header>
                  <div>
                    <span>Module {String(moduleIndex + 1).padStart(2, "0")}</span>
                    <h2 id={`${module.id}-title`}>{module.category}</h2>
                  </div>
                  <span>
                    {module.lessons.length} lesson
                    {module.lessons.length > 1 ? "s" : ""}
                  </span>
                </header>
                <div className="sql-exact-lessons">
                  {module.lessons.map(({ video, index }) => {
                    const videoId = getVideoId(video.videoLink);
                    return (
                      <button
                        type="button"
                        className="sql-exact-lesson"
                        key={video.videoLink}
                        onClick={() => openVideo(video)}
                      >
                        <span className="sql-exact-thumb">
                          <img
                            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                            alt=""
                            loading="lazy"
                          />
                          <span>Day {index + 1}</span>
                          <b aria-hidden="true">▶</b>
                        </span>
                        <span className="sql-exact-lesson-body">
                          <strong>{cleanTitle(video.title)}</strong>
                          <span>{video.description}</span>
                          <em>
                            <span>▶ Video + notes</span>
                            <span>Open lesson →</span>
                          </em>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
            <div className="sql-exact-end-cta">
              <div>
                <h2>Finished the course?</h2>
                <p>Test yourself with 100 real SQL interview questions.</p>
              </div>
              <div className="sql-exact-end-actions">
                <Link className="sql-exact-btn primary" to="/sql/interview">
                  Practice Interview Q&amp;A →
                </Link>
                <Link className="sql-exact-btn" to="/sql">
                  Back to track
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoPlayerModal
        isOpen={Boolean(selectedVideo)}
        onClose={closeVideo}
        videoUrl={selectedVideo?.videoLink || ""}
        title={selectedVideo ? cleanTitle(selectedVideo.title) : "SQL Lecture"}
        description={selectedVideo?.description || ""}
      />
    </div>
  );
}
