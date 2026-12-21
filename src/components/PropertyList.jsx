import React from "react";
import { useEffect, useMemo, useState } from "react";
import { getProperties } from "../services/api.js";
import PropertyCard from "./PropertyCard";
import PropertyDetails from "./PropertyDetails";

export default function PropertyList({ listingType }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All types");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    getProperties(listingType).then(data => { if (active) setProperties(data.filter(item => item.availability === "available")); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [listingType]);

  const filtered = useMemo(() => properties.filter(p => {
    const text = `${p.title} ${p.location?.area} ${p.location?.city}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (type === "All types" || p.propertyType === type);
  }), [properties, search, type]);

  const types = ["All types", ...new Set(properties.map(p => p.propertyType).filter(Boolean))];

  return <section className="page-container section-spacing">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 section-heading max-w-none">
      <div><p className="eyebrow">CURATED FOR YOU</p><h2 className="section-title mt-2">{listingType === "rent" ? "Available rental homes" : "Featured properties"}</h2><p className="section-description">Explore thoughtfully selected properties and find a place that feels right.</p></div>
      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
        <input className="form-input md:w-56" placeholder="Search location or name" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="form-input md:w-40" value={type} onChange={e => setType(e.target.value)}>{types.map(t => <option key={t}>{t}</option>)}</select>
      </div>
    </div>
    {loading && <p className="text-muted py-10">Loading properties…</p>}
    {error && <div className="notice-error">{error}<p className="text-sm mt-1">Start JSON Server with <code>npm run server</code>.</p></div>}
    {!loading && !error && filtered.length === 0 && <div className="empty-state">No properties match your search yet. Try another location or property type.</div>}
    {!loading && !error && filtered.length > 0 && <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map(p => <PropertyCard key={p.id} property={p} onView={() => setSelected(p)} />)}</div>}
    {selected && <PropertyDetails property={selected} onClose={() => setSelected(null)} />}
  </section>;
}
