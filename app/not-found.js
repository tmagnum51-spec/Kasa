"use client";

import { useState } from "react";
import Link from "next/link";

export default function NotFound() {
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const buttonStyle = (id) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "46px",
    padding: "0 24px",
    borderRadius: "10px",
    backgroundColor: hoveredBtn === id ? "#822a11" : "#9c3416",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: 500,
    textDecoration: "none",
    transition: "background-color 0.2s ease",
  });

  return (
    <section
      aria-labelledby="not-found-title"
      style={{
        minHeight: "calc(100vh - 180px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "48px 20px",
      }}
    >
      <p
        id="not-found-title"
        style={{
          margin: "0 0 18px",
          fontSize: "clamp(4.5rem, 15vw, 7.5rem)",
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: "#9c3416",
        }}
      >
        404
      </p>

      <p
        style={{
          margin: "0 0 36px",
          maxWidth: "460px",
          fontSize: "1.05rem",
          lineHeight: 1.5,
          color: "#1f1f1f",
        }}
      >
        Il semble que la page que vous cherchez ait pris des vacances… ou n&apos;ait
        jamais existé.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "14px",
          width: "100%",
          maxWidth: "240px",
        }}
      >
        <Link
          href="/home"
          style={buttonStyle("home")}
          onMouseEnter={() => setHoveredBtn("home")}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          Accueil
        </Link>

        <Link
          href="/home"
          style={buttonStyle("listings")}
          onMouseEnter={() => setHoveredBtn("listings")}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          Logements
        </Link>
      </div>
    </section>
  );
}