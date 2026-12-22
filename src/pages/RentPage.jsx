import { useState } from "react";

// Import shared components
import Hero from "../components/Hero.jsx";
import PropertyList from "../components/PropertyList.jsx";
import PropertyForm from "../components/PropertyForm.jsx";

function RentPage() {
  // Controls whether the property form is visible
  const [showForm, setShowForm] = useState(false);

  return (
    <main className="bg-[#F3F0E8] min-h-screen">

      {/* 1. Hero Section */}
      <Hero
        title="Find a House to Rent"
        description="Discover comfortable and affordable rental homes that suit your lifestyle and budget."
        image="/src/assets/house10.jpeg"
      />

      {/* 2. Introduction Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#B58B55]">
              EVbul Rentals
            </p>

            <h2 className="text-3xl font-bold text-[#193B32] mt-2">
              Explore Rental Properties
            </h2>

            <p className="text-gray-600 mt-3 max-w-xl">
              Browse available rental houses and find a place
              that feels like home.
            </p>
          </div>

          {/* Landlord submission button */}
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#193B32] text-white px-6 py-3 rounded-lg hover:bg-[#122C25] transition"
          >
            {showForm ? "Close Form" : "List Your Property"}
          </button>

        </div>

      </section>

      {/* 3. Property Submission Section */}
      {showForm && (
        <section className="max-w-7xl mx-auto px-6 pb-12">

          <div className="bg-white rounded-xl shadow-sm p-6">

            <h2 className="text-2xl font-bold text-[#193B32] mb-6">
              Submit Your Rental Property
            </h2>

            <PropertyForm
              listingType="rent"
              onClose={() => setShowForm(false)}
            />

          </div>

        </section>
      )}

      {/* 4. Rental Properties Section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#193B32]">
            Available Rental Houses
          </h2>

          <p className="text-gray-600 mt-2">
            Explore properties currently available for rent.
          </p>
        </div>

        {/* Display only rental properties */}
        <PropertyList listingType="rent" />

      </section>

    </main>
  );
}

export default RentPage;