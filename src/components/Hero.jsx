import React from "react";
export default function Hero({ eyebrow = "THE EVBUL COLLECTION", title, description, image, compact = false, children }) {
  return <section className={`hero relative overflow-hidden ${compact ? "hero-compact" : ""}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(15,35,29,.86), rgba(15,35,29,.35)), url("${image || "/images/house2.jpeg"}")` }}>
    <div className="page-container relative z-10 py-20 md:py-28 text-white">
      <p className="eyebrow text-amber-200 mb-4">{eyebrow}</p>
      <h1 className="font-display text-4xl md:text-6xl leading-[1.08] max-w-3xl text-amber-200">{title}</h1>
      <p className="text-white/75 mt-5 max-w-xl text-base md:text-lg">{description}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  </section>;
}
