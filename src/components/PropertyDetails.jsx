export default function PropertyDetails({ property, onClose }) {
  if (!property) return null;

  const location = [
    property.location?.area,
    property.location?.city,
    property.location?.country
  ].filter(Boolean).join(", ");

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Property details"
        className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-xl font-bold">Property details</h2>
          <button onClick={onClose} className="text-2xl" aria-label="Close">
            ×
          </button>
        </div>

        <img
          src={property.images?.[0] || "/images/house-placeholder.jpg"}
          alt={property.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-6">
          <p className="text-sm text-gray-500">{location}</p>
          <h3 className="text-2xl font-bold mt-2">{property.title}</h3>

          <p className="text-xl font-bold text-[#193B32] mt-4">
            {property.currency}{" "}
            {new Intl.NumberFormat("en-KE").format(property.price)}
            {property.listingType === "rent" ? " / month" : ""}
          </p>

          <div className="flex gap-6 py-5 border-y my-5 text-sm">
            <span>{property.bedrooms} Bedrooms</span>
            <span>{property.bathrooms} Bathrooms</span>
            <span>{property.area || "N/A"} sqm</span>
          </div>

          <h4 className="font-semibold mb-2">Description</h4>
          <p className="text-gray-600 leading-7">
            {property.description}
          </p>

          {property.features?.length > 0 && (
            <>
              <h4 className="font-semibold mt-6 mb-2">Features</h4>
              <ul className="list-disc pl-5 text-gray-600">
                {property.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}

          <p className="text-sm text-gray-500 mt-6">
            Contact details are provided by the property owner after
            the listing has been verified.
          </p>
        </div>
      </div>
    </div>
  );
}