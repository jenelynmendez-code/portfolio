"use client";

import { useState } from "react";

export default function Projects({ projects }) {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="work-grid">
        {shown.map((p, i) => {
          const body = (
            <>
              <div className={`thumb tone-${i % 3}`}>
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.title} />
                ) : (
                  <span>{p.title.charAt(0)}</span>
                )}
              </div>
              <div className="work-info">
                <span>{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </>
          );
          return (
            <li key={p.title} className="work">
              {p.link ? (
                <a href={p.link} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}