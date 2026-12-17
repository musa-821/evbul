export default function Hero({
  title,
  description,
  image,
  children
}) {
  return (
    <section
      className="relative min-h-[360px] md:min-h-[430px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(15,30,25,0.58), rgba(15,30,25,0.58)), url("${image}")`
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-5 py-16 text-white">
        <p className="uppercase tracking-[0.2em] text-sm text-[#E2C69E] mb-4">
          EVbul Property Marketplace
        </p>

        <h1 className="font-display text-4xl md:text-6xl max-w-3xl leading-tight">
          {title}
        </h1>

        <p className="mt-5 text-gray-100 max-w-2xl leading-7">
          {description}
        </p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}