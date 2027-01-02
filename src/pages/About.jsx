import { Link } from "react-router-dom";
import {
  FaBolt,
  FaCode,
  FaDatabase,
  FaGlobe,
  FaHandshake,
  FaJava,
  FaLinkedin,
  FaNetworkWired,
  FaSitemap,
  FaYoutube,
} from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";
import "./About.css";

const expertise = [
  { label: "Java", icon: FaJava, color: "#f89820" },
  { label: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
  { label: "Microservices", icon: FaNetworkWired, color: "#a78bfa" },
  { label: "SQL", icon: FaDatabase, color: "#38bdf8" },
  { label: "DSA", icon: FaCode, color: "#fbbf24" },
  { label: "System Design", icon: FaSitemap, color: "#67e8f9" },
  { label: "Reactive Programming", icon: FaBolt, color: "#f472b6" },
];

export default function About() {
  return (
    <main className="about-reference-page">
      <section className="about-reference-hero">
        <div className="about-reference-copy">
          <span className="about-reference-eyebrow">About BSK Coding</span>
          <h1>
            Learn with real
            <span>production experience</span>
          </h1>
          <p>
            BSK Coding is a learning platform created by Venkatesh Bharath to
            help developers navigate their career journey through structured
            roadmaps, hands-on learning paths and real-world interview
            preparation.
          </p>
          <div className="about-reference-actions">
            <Link className="about-reference-primary" to="/">
              Explore Learning Tracks
            </Link>
            <Link className="about-reference-secondary" to="/contact">
              Contact BSK Coding
            </Link>
          </div>
        </div>
        <aside className="about-reference-founder">
          <img src="/founder.png" alt="Venkatesh Bharath" />
          <div>
            <strong>Venkatesh Bharath</strong>
            <span>Technical Specialist · Founder at BSK Coding</span>
          </div>
        </aside>
      </section>

      <section className="about-reference-stats" aria-label="BSK Coding overview">
        <div><strong>5+</strong><span>Years Experience</span></div>
        <div><strong>Free</strong><span>Learning</span></div>
        <div><strong>12+</strong><span>Tracks</span></div>
        <div><strong>120+</strong><span>Hands-on Modules</span></div>
      </section>

      <section className="about-reference-section">
        <div>
          <span className="about-reference-kicker">The founder</span>
          <h2>Venkatesh Bharath</h2>
        </div>
        <div className="about-reference-text">
          <p>
            Venkatesh Bharath is a passionate Technical Specialist with 5+ years
            of hands-on experience in Java, Spring Boot and backend development.
          </p>
          <p>
            He created BSK Coding to help fellow developers navigate their career
            journey through structured roadmaps, hands-on learning paths and
            real-world interview preparation.
          </p>
        </div>
      </section>

      <section className="about-reference-section">
        <div>
          <span className="about-reference-kicker">Core expertise</span>
          <h2>Built from production experience</h2>
        </div>
        <div className="about-reference-expertise">
          {expertise.map(({ label, icon: Icon, color }) => (
            <span key={label} className="about-reference-badge">
              <Icon style={{ color }} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <section className="about-reference-section">
        <div>
          <span className="about-reference-kicker">Why BSK Coding</span>
          <h2>What you get here</h2>
        </div>
        <ul className="about-reference-highlights">
          <li>Clear, structured roadmaps — always know what to learn next</li>
          <li>Hands-on learning paths built from real production experience</li>
          <li>Interview preparation with real company questions and answers</li>
          <li>Java, Spring Boot, Microservices, SQL, DSA and System Design tracks</li>
          <li>Free video lessons, course notes and guided practice</li>
        </ul>
      </section>

      <section className="about-reference-socials">
        <a href="https://www.youtube.com/@bskcoding" target="_blank" rel="noreferrer">
          <FaYoutube aria-hidden="true" />
          <span>YouTube<small>Free video lessons</small></span>
        </a>
        <a href="https://topmate.io/venkatesh_bharath" target="_blank" rel="noreferrer">
          <FaHandshake aria-hidden="true" />
          <span>1:1 Call<small>Career mentorship</small></span>
        </a>
        <a href="https://www.linkedin.com/company/bsk-coding/" target="_blank" rel="noreferrer">
          <FaLinkedin aria-hidden="true" />
          <span>LinkedIn<small>Connect & follow</small></span>
        </a>
        <a href="https://bskcoding.com" target="_blank" rel="noreferrer">
          <FaGlobe aria-hidden="true" />
          <span>Website<small>Explore BSK Coding</small></span>
        </a>
      </section>
    </main>
  );
}
