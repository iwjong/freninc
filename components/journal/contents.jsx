"use client";

import { useEffect, useState } from "react";

// The contents list. It marks the section being read, and works as a plain list of links without script.
export default function Contents({ sections }) {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    // Each id sits on a heading; the section around it is what stays in view while it is read.
    const ids = new Map();
    sections.forEach((section) => {
      const heading = document.getElementById(section.id);
      if (heading) ids.set(heading.closest("section") ?? heading, section.id);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setCurrent(ids.get(visible[0].target));
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    ids.forEach((id, target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="j-contents" aria-labelledby="methods-title">
      <p className="j-contents-title" id="methods-title">Our design methods</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={current === section.id ? "location" : undefined}>
              {section.method}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
