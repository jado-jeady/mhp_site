import { Link } from "react-router-dom";
import { Building2, MapPin, ArrowRight } from "lucide-react";

export default function HospitalCard({ hospital }) {
  return (
    <div className="card p-6 hover:shadow-lg transition-all group">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {hospital.logoUrl ? (
            <img
              src={hospital.logoUrl}
              alt={hospital.name}
              className="w-full h-full object-contain p-1"
            />
          ) : (
            <Building2 className="text-brand-600" size={24} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 truncate">{hospital.name}</h3>
          <p className="text-xs text-brand-600 capitalize mt-0.5">
            {hospital.type.replace("_", " ")}
          </p>
          {hospital.district && (
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <MapPin size={12} /> {hospital.district}
            </p>
          )}
        </div>
      </div>
      {hospital.description && (
        <p className="text-sm text-gray-600 mt-4 line-clamp-2">
          {hospital.description}
        </p>
      )}
      <Link
        to={`/hospitals/${hospital.id}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2 transition-all"
      >
        View Details <ArrowRight size={14} />
      </Link>
    </div>
  );
}
