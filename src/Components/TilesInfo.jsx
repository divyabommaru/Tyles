import React, { useState } from "react";
import tilesInfoConfig from "../config/tilesInfoConfig";
import "../Style/tilesinfo.css"

export default function TilesInfo({ category }) {
  const [expanded, setExpanded] = useState(false);

  // fallback to "floor" if no category found
  const info = tilesInfoConfig[category] || tilesInfoConfig["floor"];

  return (
    <section className="tiles-info ">
      <h2>{info.title}</h2>
      {info.description.map((para, index) => (
        <p key={index}>{para}</p>
      ))}

      {/* Extra hidden section */}
      {expanded && (
        <div className="extra-content">
          <h3>More About {info.title}</h3>
          <p>
            Discover the latest collections like Ceramic, Porcelain, Designer,
            Digital, Double Charge, Glazed, Cool Tiles, Highlighter, Full Body
            Vitrified, End Match Tiles, and more.
          </p>
        </div>
      )}

      <button
        className="read-toggle-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    </section>
  );
}