import React from "react";
export default function PropertyDetails({ property, onClose }) {
  return <div className="fixed inset-0 z-50 bg-black/55 p-4 flex items-center justify-center" onClick={onClose}>
    <div className="bg-white rounded-card max-w-xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
      <img src={property.images?.[0] || "/images/house1.svg"} alt={property.title} className="w-full aspect-video object-cover" />
      <div className="p-6">
        <p className="eyebrow">{property.location?.area}, {property.location?.city}</p>
        <h2 className="font-display text-3xl mt-2">{property.title}</h2>
        <p className="property-price mt-3">KES {Number(property.price).toLocaleString("en-KE")}{property.listingType === "rent" ? " / month" : ""}</p>
        <p className="text-muted mt-4">{property.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">{(property.features || []).map(f => <span className="feature-chip" key={f}>{f}</span>)}</div>
        <p className="text-xs text-muted mt-5">Contact details are shared by the property owner directly; this demo does not publish private contact information.</p>
        <button className="btn-primary mt-6" onClick={onClose}>Close details</button>
      </div>
    </div>
  </div>;
}
