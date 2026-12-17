const services = [
  {
    title: "Property Sales",
    description: "Explore properties available for purchase and find a place to call home."
  },
  {
    title: "Property Rentals",
    description: "Discover houses and apartments available for rent."
  },
  {
    title: "Property Listing",
    description: "Give property owners a way to present their properties to potential customers."
  },
  {
    title: "Property Search Assistance",
    description: "Tell us what you need and submit your preferred location and budget."
  }
];

export default function ServicesList() {
  return (
    <section className="grid sm:grid-cols-2 gap-8">
      {services.map((service) => (
        <article key={service.title} className="border-l-2 border-[#B58B55] pl-5 py-2">
          <h3 className="text-xl font-semibold text-[#193B32]">
            {service.title}
          </h3>
          <p className="text-gray-600 leading-7 mt-3">
            {service.description}
          </p>
        </article>
      ))}
    </section>
  );
}