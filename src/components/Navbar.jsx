import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, CalendarCheck, Stethoscope } from "lucide-react";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/doctors", label: "Doctors" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur-sm"
          : "bg-white shadow-sm"
      }`}
    >
      <nav className="container-x flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center">
            <Stethoscope className="text-white" size={20} />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-gray-900">
              Medical Healthcare
            </p>
            <p className="text-xs text-gray-500">Partners</p>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "text-brand-700 bg-brand-50"
                    : "text-gray-700 hover:text-brand-700 hover:bg-gray-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/track"
            className="text-sm font-medium text-gray-700 hover:text-brand-700 px-3"
          >
            Track Appointment
          </Link>
          <Link to="/book" className="btn-primary">
            <CalendarCheck size={16} /> Book Now
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-gray-700"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t">
          <div className="container-x py-4 space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `block px-3 py-2 text-sm font-medium rounded-lg ${
                    isActive ? "text-brand-700 bg-brand-50" : "text-gray-700"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/track"
              className="block px-3 py-2 text-sm font-medium text-gray-700"
            >
              Track Appointment
            </Link>
            <Link to="/book" className="btn-primary w-full mt-2">
              <CalendarCheck size={16} /> Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
