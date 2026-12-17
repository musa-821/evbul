export default function PropertyCard({ property, onView }) {
  const location = [
    property.location?.area,
    property.location?.city
  ].filter(Boolean).join(", ");

  const price = new Intl.NumberFormat("en-KE").format(property.price);

  return (
    <article className="bg-white border border-gray-200 overflow-hidden">
      <button
        onClick={onView}
        className="w-full text-left"
        aria-label={`View ${property.title}`}
      >
        <div className="relative">
          <img
            src={property.images?.[0] || "/images/house-placeholder.jpg"}
            alt={property.title}
            className="w-full h-64 object-cover"
          />

          <span className="absolute top-4 left-4 bg-[#193B32] text-white text-xs px-3 py-2 uppercase">
            For {property.listingType}
          </span>
        </div>

        <div className="p-5">
          <p className="text-sm text-gray-500">{location}</p>

          <h3 className="text-lg font-semibold text-gray-900 mt-2">
            {property.title}
          </h3>

          <p className="text-xl font-bold text-[#193B32] mt-4">
            {property.currency} {price}
            {property.listingType === "rent" && (
              <span className="text-xs font-normal text-gray-500">
                {" "}/ month
              </span>
            )}
          </p>

          <div className="flex gap-5 text-sm text-gray-600 mt-4 border-t pt-4">
            <span>{property.bedrooms} Bedrooms</span>
            <span>{property.bathrooms} Bathrooms</span>
            {property.area && <span>{property.area} sqm</span>}
          </div>
        </div>
      </button>
    </article>
  );
}