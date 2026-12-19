"use client";
import { useEffect, useState } from "react";

// Short branded intro on the first visit of a session.
export default function Preloader() {
  const [state, setState] = useState("hidden");
  useEffect(() => {
    if (sessionStorage.getItem("tw-intro")) return;
    sessionStorage.setItem("tw-intro", "1");
    setState("show");
    const a = setTimeout(() => setState("leave"), 1700);
    const b = setTimeout(() => setState("hidden"), 2600);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (state === "hidden") return null;
  return (
    <div className={`preloader ${state}`} aria-hidden>
      <div className="preloader-inner">
        <img src="/images/favicon.png" alt="" className="preloader-mark" />
        <div className="preloader-words">
          <span>Touchwood</span>
          <em>Lifespaces</em>
        </div>
        <p>Thoughtful by Nature</p>
        <span className="preloader-line"><i /></span>
      </div>
    </div>
  );
}
