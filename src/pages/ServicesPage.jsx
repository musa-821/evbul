import Hero from "../components/Hero.jsx";
import ServicesList from "../components/ServiceList.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import HousingRequestForm from "../components/HousingRequestForm.jsx";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-page">

      {/* Hero Section */}
      <Hero
        title="Property Services Made Simple"
        description="Whether you are buying, renting, or listing a property, EVbul helps connect you with the right opportunities. Explore our services and take the next step towards better living."
        image="/src/assets/house3.jpeg"
      />

      {/* Our Services */}
      <section className="page-container section-spacing">

        <div className="section-heading">
          <p className="eyebrow">What We Offer</p>

          <h2 className="section-title mt-3">
            Our Property Services
          </h2>

          <p className="section-description">
            Discover practical property services designed to help
            property owners, buyers, and tenants.
          </p>
        </div>

        <ServicesList />

      </section>

      {/* How It Works */}
      <section className="bg-white">

        <div className="page-container section-spacing">

          <div className="section-heading">
            <p className="eyebrow">Simple Process</p>

            <h2 className="section-title mt-3">
              How EVbul Works
            </h2>

            <p className="section-description">
              Finding or listing a property does not have to be
              complicated. Follow these simple steps.
            </p>
          </div>

          <HowItWorks />

        </div>

      </section>

      {/* Housing Request */}
      <section className="page-container section-spacing">

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          <div className="lg:sticky lg:top-24">

            <p className="eyebrow">Find Your Property</p>

            <h2 className="section-title mt-3">
              Tell Us What You Are Looking For
            </h2>

            <p className="section-description">
              Haven't found a property that meets your needs?
              Submit your preferred property type, location,
              budget, and requirements. Our team can review
              your request and help you with the next steps.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex gap-4">
                <span className="text-accent font-bold text-xl">
                  01
                </span>

                <div>
                  <h3 className="font-semibold">
                    Share your preferences
                  </h3>

                  <p className="text-muted text-sm mt-1">
                    Tell us your preferred location, property
                    type, and budget.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-accent font-bold text-xl">
                  02
                </span>

                <div>
                  <h3 className="font-semibold">
                    Submit your request
                  </h3>

                  <p className="text-muted text-sm mt-1">
                    Provide your contact information so we
                    can follow up.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-accent font-bold text-xl">
                  03
                </span>

                <div>
                  <h3 className="font-semibold">
                    Wait for a response
                  </h3>

                  <p className="text-muted text-sm mt-1">
                    Your request can be reviewed by the EVbul
                    team.
                  </p>
                </div>
              </div>

            </div>

          </div>

          <div>
            <HousingRequestForm />
          </div>

        </div>

      </section>

    </div>
  );
}