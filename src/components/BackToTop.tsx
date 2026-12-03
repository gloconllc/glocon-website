"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`to-top${show ? " show" : ""}`} onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      Top
    </button>
  );
}
