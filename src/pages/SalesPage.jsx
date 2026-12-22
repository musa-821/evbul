
import React from "react";
import Hero from "../components/Hero.jsx";
import PropertyList from "../components/PropertyList.jsx";
import PropertyForm from "../components/PropertyForm.jsx";

export default function SalesPage() {
  return (
    <main className="min-h-screen bg-page">

      {/* HERO SECTION */}
      <Hero
        eyebrow="EVBUL PROPERTY MARKETPLACE"
        title="Discover a Property That Feels Like Home"
        description="Explore exceptional properties for sale across Kenya. Find beautiful homes, modern villas and valuable investment opportunities with EVBUL."
        image="/src/assets/house7.jpeg"
      >
        <div className="flex flex-wrap gap-4">

          <a
            href="#properties"
            className="btn-primary !border-accent !bg-accent hover:!border-brand-dark hover:!bg-brand-dark"
          >
            Explore Properties
          </a>

          <a
            href="#list-property"
            className="btn-secondary !border-white/60 !bg-transparent !text-white hover:!bg-white hover:!text-brand"
          >
            List Your Property
          </a>

        </div>
      </Hero>


      {/* INTRODUCTION SECTION */}
      <section className="page-container section-spacing">

        <div className="grid items-center gap-12 md:grid-cols-2">

          <div>

            <p className="eyebrow">
              FIND YOUR NEXT PROPERTY
            </p>

            <h2 className="section-title mt-3">
              A Better Way to Find Your Dream Home
            </h2>

            <p className="section-description">
              Your property journey starts here. EVBUL brings
              together available properties to help you discover
              the right home or investment opportunity.
            </p>

            <p className="mt-4 leading-7 text-muted">
              Whether you are looking for a spacious family villa,
              a modern townhouse or a property for investment,
              explore our available listings and find a place
              that matches your needs.
            </p>

            <a href="#properties" className="btn-primary mt-7">
              Browse Properties
            </a>

          </div>

          <div className="relative">

            <img
              src="/src/assets/house16.jpeg"
              alt="Beautiful modern property"
              className="h-[320px] w-full rounded-lg object-cover shadow-card md:h-[400px]"
            />

            <div className="absolute bottom-5 left-5 rounded-md bg-white px-5 py-4 shadow-soft">

              <p className="text-sm font-semibold text-brand">
                EVBUL Properties
              </p>

              <p className="text-xs text-muted">
                Find a place to call home
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* AVAILABLE PROPERTIES */}
      <section
        id="properties"
        className="scroll-mt-20 bg-surface-muted py-16 md:py-20"
      >

        <PropertyList listingType="sale" />

      </section>


      {/* WHY CHOOSE EVBUL */}
      <section className="page-container section-spacing">

        <div className="mx-auto mb-12 max-w-2xl text-center">

          <p className="eyebrow">
            WHY EVBUL
          </p>

          <h2 className="section-title mt-3">
            Making Property Search Easier
          </h2>

          <p className="section-description mx-auto">
            We bring property opportunities and useful information
            together to make your property search more convenient.
          </p>

        </div>


        <div className="grid gap-6 md:grid-cols-3">

          <div className="property-card p-7">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-brand-light text-2xl text-brand">
              ⌂
            </div>

            <h3 className="text-xl font-semibold">
              Quality Properties
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Explore different property options and investment
              opportunities.
            </p>

          </div>


          <div className="property-card p-7">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-accent-light text-2xl text-accent">
              ✓
            </div>

            <h3 className="text-xl font-semibold">
              Easy Property Search
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Find properties using search and property type
              filters to narrow down your choices.
            </p>

          </div>


          <div className="property-card p-7">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-brand-light text-2xl text-brand">
              ◆
            </div>

            <h3 className="text-xl font-semibold">
              Better Decisions
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Review property descriptions, locations, prices
              and features before making your decision.
            </p>

          </div>

        </div>

      </section>


      {/* PROPERTY OWNER FORM */}
      <section
        id="list-property"
        className="scroll-mt-20 bg-surface-muted py-16 md:py-20"
      >

        <div className="page-container">

          <div className="mx-auto mb-10 max-w-2xl text-center">

            <p className="eyebrow">
              PROPERTY OWNERS
            </p>

            <h2 className="section-title mt-3">
              Have a Property for Sale?
            </h2>

            <p className="section-description mx-auto">
              Share your property details with EVBUL and give
              potential buyers an opportunity to discover it.
            </p>

          </div>


          <div className="mx-auto max-w-3xl">

            <PropertyForm listingType="sale" />

          </div>

        </div>

      </section>


      {/* FINAL CALL TO ACTION */}
      <section className="page-container py-20">

        <div className="rounded-lg bg-brand px-6 py-14 text-center text-white md:px-16">

          <p className="eyebrow !text-accent-light">
            YOUR FUTURE STARTS HERE
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold !text-white md:text-4xl">
            Ready to Own Your Dream Property?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
            Take the next step towards owning your ideal home.
            Explore available properties and discover your
            next investment opportunity.
          </p>

          <a
            href="#properties"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-8 font-semibold text-white transition hover:bg-[#9b7545]"
          >
            Explore Properties
          </a>

        </div>

      </section>

    </main>
  );
}
