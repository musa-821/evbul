const steps = [
  {
    number: "01",
    title: "Explore",
    description: "Browse houses available for sale or rent."
  },
  {
    number: "02",
    title: "Choose or request",
    description: "View property details or tell us what kind of property you need."
  },
  {
    number: "03",
    title: "Connect",
    description: "Submit an enquiry so you can take the next step."
  }
];

export default function HowItWorks() {
  return (
    <section className="grid md:grid-cols-3 gap-8">
      {steps.map((step) => (
        <article key={step.number} className="border-t border-gray-300 pt-5">
          <p className="text-[#B58B55] text-sm font-bold">{step.number}</p>
          <h3 className="text-xl font-semibold mt-3">{step.title}</h3>
          <p className="text-gray-600 leading-7 mt-2">
            {step.description}
          </p>
        </article>
      ))}
    </section>
  );
}