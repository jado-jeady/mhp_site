import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 bg-gray-50 min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <p className="text-7xl font-extrabold text-brand-600">404</p>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">
          Page not found
        </h1>
        <p className="text-gray-600 mt-2">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link to="/" className="btn-primary">
            <Home size={16} /> Go Home
          </Link>
          <Link to="/doctors" className="btn-secondary">
            <Search size={16} /> Find a Doctor
          </Link>
        </div>
      </div>
    </section>
  );
}
