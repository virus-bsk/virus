import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";
import "./ReferenceInnerFrame.css";

export default function ReferenceInnerFrame({ slug, kind = "topic" }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigation = async (event) => {
      if (event.data?.type === "bsk-reference-navigate" && typeof event.data.route === "string") {
        if (/^https?:\/\//i.test(event.data.route)) window.location.assign(event.data.route);
        else navigate(event.data.route);
      }
      if (event.data?.type === "bsk-reference-logout") {
        await logout();
        navigate("/login");
      }
    };
    window.addEventListener("message", handleNavigation);
    return () => window.removeEventListener("message", handleNavigation);
  }, [navigate]);

  useEffect(() => {
    const iframe = document.querySelector(".reference-inner-frame");
    const sendState = () => {
      const user = getCurrentUser();
      iframe?.contentWindow?.postMessage(
        { type: "bsk-reference-state", auth: { loggedIn: !!user, user } },
        "*",
      );
    };
    iframe?.addEventListener("load", sendState);
    sendState();
    return () => iframe?.removeEventListener("load", sendState);
  }, [slug, kind]);

  const suffix = kind === "topic" ? "" : `-${kind}`;
  return (
    <iframe
      className="reference-inner-frame"
      src={`${import.meta.env.BASE_URL}reference-inner-pages/${slug}${suffix}.html`}
      title={`${slug} ${kind}`}
    />
  );
}
