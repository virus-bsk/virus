import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { skills } from "../data/skills";
import { getCurrentUser, logout } from "../utils/auth";
import "./HomeReference.css";

const TRACK_PROGRESS_IDS = {
  "track-roadmap": "90-day-job-roadmap",
  "track-sql": "sql-databases",
  "track-java": "java",
  "track-java30": "java-30-coding-questions",
  "track-spring": "spring-boot",
  "track-microservices": "microservices",
  "track-kafka": "apache-kafka",
  "track-reactive": "reactive-programming",
  "track-javascript": "javascript",
  "track-react": "reactjs",
  "track-dsa": "dsa",
  "track-system-design": "system-design",
  "track-company": "company-interview",
};

function Home() {
  const navigate = useNavigate();
  const iframeRef = useRef(null);

  useEffect(() => {
    const handleReferenceMessage = async (event) => {
      if (event.data?.type === "bsk-reference-navigate") {
        const route = event.data.route;
        if (typeof route === "string" && /^https?:\/\//i.test(route)) {
          window.location.assign(route);
        } else if (typeof route === "string") {
          navigate(route);
        }
      }
      if (event.data?.type === "bsk-reference-logout") {
        await logout();
        navigate("/login");
      }
    };

    window.addEventListener("message", handleReferenceMessage);
    return () => window.removeEventListener("message", handleReferenceMessage);
  }, [navigate]);

  useEffect(() => {
    const sendReferenceState = () => {
      const currentUser = getCurrentUser();
      const progress = {};
      Object.entries(TRACK_PROGRESS_IDS).forEach(([trackId, skillId]) => {
        progress[trackId] =
          skills.find((skill) => skill.id === skillId)?.progress ?? 0;
      });
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: "bsk-reference-state",
          auth: {
            loggedIn: !!currentUser,
            user: currentUser,
          },
          progress,
        },
        "*",
      );
    };

    const iframe = iframeRef.current;
    iframe?.addEventListener("load", sendReferenceState);
    sendReferenceState();
    return () => iframe?.removeEventListener("load", sendReferenceState);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      className="bsk-reference-frame"
      src={`${import.meta.env.BASE_URL}BSK-Coding-reference.html`}
      title="BSK Coding"
    />
  );
}

export default Home;
