import { useEffect, useMemo, useState } from "react";
import { getProperties } from "../services/api";
import PropertyCard from "./PropertyCard";
import PropertyDetails from "./PropertyDetails";
import SearchFilter from "./SearchFilter";

export default function PropertyList({ listingType }) {
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    location: "",
    propertyType: "",
    maxPrice: "",
    bedrooms: ""
  });

  useEffect(() => {
    let active = true;

    async function loadProperties() {
      try {
        setLoading(true);
        setError("");

        const data = await getProperties(listingType);

        if (active) setProperties(data);
      } catch (err) {
        if (active) setError("Unable to load properties. Check that JSON Server is running.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProperties();

    return () => {
      active = false;
    };
  }, [listingType]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const location = [
        property.location?.area,
        property.location?.city,
        property.location?.country
      ].join(" ").toLowerCase();

      const matchesLocation = location.includes(filters.location.toLowerCase());

      const matchesType =
        !filters.propertyType ||
        property.propertyType === filters.propertyType;

      const matchesPrice =
        !filters.maxPrice ||
        property.price <= Number(filters.maxPrice);

      const matchesBedrooms =
        !filters.bedrooms ||
        property.bedrooms >= Number(filters.bedrooms);

      return (
        matchesLocation &&
        matchesType &&
        matchesPrice &&
        matchesBedrooms
      );
    });
  }, [properties, filters]);

  if (loading) {
    return <p className="py-12 text-center">Loading properties...</p>;
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">
      <SearchFilter filters={filters} setFilters={setFilters} />

      {error && <p className="text-red-600 mt-6">{error}</p>}

      {!error && (
        <>
          <div className="flex justify-between items-center mt-10 mb-6">
            <h2 className="text-2xl font-semibold">
              Available properties
            </h2>
            <span className="text-sm text-gray-500">
              {filteredProperties.length} results
            </span>
          </div>

          {filteredProperties.length === 0 ? (
            <p className="py-12 text-center text-gray-500">
              No properties match your search.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onView={() => setSelectedProperty(property)}
                />
              ))}
            </div>
          )}
        </>
      )}

      <PropertyDetails
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </section>
  );
}