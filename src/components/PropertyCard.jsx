import React from "react";
export default function PropertyCard({ property, onView }) {
  const image = property.images?.[0] || "/images/house1.svg";
  const money = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(Number(property.price || 0));
  return <article className="property-card group">
    <button type="button" onClick={onView} className="w-full text-left">
      <div className="relative overflow-hidden">
        <img className="property-image transition-transform duration-500 group-hover:scale-[1.03]" src={image} alt={property.title} />
        <span className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">{property.listingType === "rent" ? "For rent" : "For sale"}</span>
      </div>
      <div className="p-5">
        <p className="property-location">{property.location?.area}, {property.location?.city}</p>
        <h3 className="font-display text-xl font-semibold mt-1">{property.title}</h3>
        <p className="property-price mt-3">KES {money}{property.listingType === "rent" ? <span className="text-xs font-normal text-muted"> / month</span> : null}</p>
        <div className="mt-4 pt-4 border-t border-line flex gap-5 text-xs text-muted">
          <span>▣ {property.bedrooms} beds</span><span>♧ {property.bathrooms} baths</span><span>⌗ {property.area} {property.areaUnit}</span>
        </div>
      </div>
    </button>
  </article>;
}
