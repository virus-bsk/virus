import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../../utils/auth";
import "./SQLReferenceFrame.css";

export default function SQLTopics() {
  const navigate = useNavigate();
  const iframeRef = useRef(null);
  useEffect(() => {
    const handleMessage = async (event) => {
      if (event.data?.type === "bsk-reference-navigate") {
        const route = event.data.route;
        if (/^https?:\/\//i.test(route)) window.location.assign(route);
        else navigate(route);
      }
      if (event.data?.type === "bsk-reference-logout") {
        await logout();
        navigate("/login");
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [navigate]);

  useEffect(() => {
    const sendState = () => {
      const user = getCurrentUser();
      iframeRef.current?.contentWindow?.postMessage(
        { type: "bsk-reference-state", auth: { loggedIn: !!user, user } },
        "*",
      );
    };
    const iframe = iframeRef.current;
    iframe?.addEventListener("load", sendState);
    sendState();
    return () => iframe?.removeEventListener("load", sendState);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      className="sql-reference-frame"
      src={`${import.meta.env.BASE_URL}sql-reference.html`}
      title="SQL and Databases"
    />
  );
}
