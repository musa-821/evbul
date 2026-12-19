import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="bg-[#122C25] text-white mt-20">
      <div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/src/assets/Mylogoo.jpeg" alt="EVbul logo" className="h-9 w-auto" />
            <h2 className="text-2xl font-bold text-[#D8B98C]">EVbul</h2>
          </div>
          <p className="text-gray-300 text-sm leading-7">
            A property marketplace connecting people with
            houses they want to buy or rent.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-[#D8B98C]">Explore</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-300">
            <Link to="/">Sales Houses</Link>
            <Link to="/rent">Rent Houses</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-[#D8B98C]">Get in touch</h3>
          <p className="text-sm text-gray-300">
            Have a property to list or need help finding a home?
          </p>
          <Link
            to="/contact"
            className="inline-block mt-4 text-[#D8B98C] underline"
          >
            Contact EVbul
          </Link>
        </div>
      </div>

      <div className="border-t border-white/20 py-5 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} EVbul. All rights reserved.
      </div>
    </footer>
  );
}