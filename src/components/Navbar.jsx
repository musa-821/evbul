import { Link, NavLink } from "react-router-dom";


export default function Navbar() {
  const links = [
    { name: "Sales Houses", path: "/" },
    { name: "Rent Houses", path: "/rent" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/src/assets/Mylogoo.jpeg"
            alt="EVbul logo"
            className="h-15 w-auto max-w-[220px]object-contain "
          />
          <span className="text-2xl font-bold text-brand[#193B32]">
            EVbul
          </span>
        
        </Link>
        

        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-[#193B32] border-b-2 border-[#B58B55] pb-1"
                    : "text-gray-600 hover:text-[#193B32]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/services"
          className="bg-[#193B32] text-white px-5 py-3 text-sm font-medium hover:bg-[#122C25]"
        >
          Find a House
        </Link>
      </nav>

      <div className="md:hidden flex justify-center gap-5 px-3 pb-4 flex-wrap">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              isActive ? "text-[#193B32] font-bold" : "text-gray-600"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </header>
  );
}