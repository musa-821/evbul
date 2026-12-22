
import React from "react";
import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <main>
      {/* Hero Section */}
      <Hero
        eyebrow="WE ARE HERE FOR YOU"
        title="Let's Find Your Perfect Property Together."
        description="Have questions about buying, renting, or selling a property? Our team is ready to help you make the right move."
        image="/images/house2.jpeg"
      />

      {/* Contact Information */}
      <section className="section-spacing">
        <div className="page-container">

          <div className="section-heading">
            <p className="eyebrow">GET IN TOUCH</p>

            <h2 className="section-title mt-3">
              We Would Love to Hear From You
            </h2>

            <p className="section-description">
              Whether you are searching for a new home or looking
              to list your property, contact the EVbul team.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Location */}
            <div className="bg-white border border-line p-7 rounded-lg shadow-soft">
              <div className="w-12 h-12 flex items-center justify-center bg-brand-light text-brand text-2xl rounded">
                ⌖
              </div>

              <h3 className="text-xl mt-5 mb-2 font-semibold">
                Our Location
              </h3>

              <p className="text-muted">
                Nairobi, Kenya
              </p>

              <p className="text-muted text-sm mt-2">
                Contact our team for location and office details.
              </p>
            </div>

            {/* Email */}
            <div className="bg-white border border-line p-7 rounded-lg shadow-soft">
              <div className="w-12 h-12 flex items-center justify-center bg-brand-light text-brand text-2xl rounded">
                @
              </div>

              <h3 className="text-xl mt-5 mb-2 font-semibold">
                Email Support
              </h3>

              <p className="text-muted">
                Send us your questions through our contact form.
              </p>

              <p className="text-sm text-brand font-semibold mt-2">
                Available for property enquiries
              </p>
            </div>

            {/* Customer Support */}
            <div className="bg-white border border-line p-7 rounded-lg shadow-soft">
              <div className="w-12 h-12 flex items-center justify-center bg-brand-light text-brand text-2xl rounded">
                ☎
              </div>

              <h3 className="text-xl mt-5 mb-2 font-semibold">
                Customer Support
              </h3>

              <p className="text-muted">
                Our team is ready to assist with property enquiries.
              </p>

              <p className="text-sm text-brand font-semibold mt-2">
                Send us a message anytime
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="pb-20">
        <div className="page-container">

          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left Information */}
            <div className="pt-5">
              <p className="eyebrow">
                CONTACT EVBUL
              </p>

              <h2 className="section-title mt-3">
                Let's Make Your Property Journey Easier.
              </h2>

              <p className="section-description mt-5">
                Finding the right property should be simple.
                Tell us what you need, and our team will help
                you with the next steps.
              </p>

              <div className="mt-8 space-y-5">

                <div className="flex gap-4 items-start">
                  <span className="text-brand text-xl">01.</span>

                  <div>
                    <h3 className="font-semibold">
                      Buying a property
                    </h3>

                    <p className="text-muted text-sm mt-1">
                      Get assistance finding a suitable property.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="text-brand text-xl">02.</span>

                  <div>
                    <h3 className="font-semibold">
                      Renting a property
                    </h3>

                    <p className="text-muted text-sm mt-1">
                      Find a home that matches your needs and budget.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="text-brand text-xl">03.</span>

                  <div>
                    <h3 className="font-semibold">
                      Selling your property
                    </h3>

                    <p className="text-muted text-sm mt-1">
                      Connect with potential property buyers.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Existing Reusable Form */}
            <ContactForm />

          </div>
        </div>
      </section>

    </main>
  );
}
