import { Link } from "react-router-dom";
import {
  Stethoscope,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-x py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <img
                src="/logo-circle.png"
                alt="Medical Healthcare Partners Logo"
                className="w-11 h-11 object-contain shrink-0"
              />
            </div>
            <span className="font-bold text-white">
              Medical Healthcare Partners
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Connecting patients with trusted doctors and hospitals across Rwanda
            through technology, care, and partnership.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link to="/doctors" className="hover:text-white">
                Our Doctors
              </Link>
            </li>
            <li>
              <Link to="/hospitals" className="hover:text-white">
                Partner Hospitals
              </Link>
            </li>
            <li>
              <Link to="/partnership" className="hover:text-white">
                Become a Partner
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Get Started</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/book" className="hover:text-white">
                Book Appointment
              </Link>
            </li>
            <li>
              <Link to="/track" className="hover:text-white">
                Track Appointment
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" /> Remera,
              Gasabo, Kigali, Rwanda
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 flex-shrink-0" />{" "}
              support@medicalpartners.rw
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 flex-shrink-0" /> (+250) 788
              790 149
            </li>
          </ul>
          <div className="flex gap-3 mt-5">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Medical Healthcare Partners Ltd. All
            rights reserved.
          </p>
          <p>Built with care in Rwanda 🇷🇼</p>
        </div>
      </div>
    </footer>
  );
}
