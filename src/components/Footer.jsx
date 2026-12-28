import { useState, useEffect } from "react";
export default function Footer() {
  const [visible, setVisible] = useState(() => window.scrollY >= 320);
  useEffect(() => {
    const update = () => setVisible(window.scrollY >= 320);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <a
      className="up"
      hidden={!visible}
      onClick={() =>
        document.querySelector(".brand").focus({ preventScroll: true })
      }
      href="#home"
      aria-label="Back to top"
      title="Back to top"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20V4M5 11l7-7 7 7" />
      </svg>
    </a>
  );
}
