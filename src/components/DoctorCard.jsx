import { Link } from "react-router-dom";
import { Star, Stethoscope, Building2, ArrowRight } from "lucide-react";
import { formatMoney } from "../utils/format";

export default function DoctorCard({ doctor }) {
  const name = doctor.user?.fullName || "Doctor";
  return (
    <div className="card overflow-hidden hover:shadow-lg transition-all group">
      <div className="h-32 bg-gradient-to-br from-brand-500 to-brand-900 relative">
        {doctor.photoUrl ? (
          <img
            src={doctor.photoUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Stethoscope className="text-white/40" size={40} />
          </div>
        )}
      </div>
      <div className="p-5 -mt-8 relative">
        <div className="w-16 h-16 rounded-xl bg-white border-4 border-white shadow-md flex items-center justify-center mb-3">
          <Stethoscope className="text-brand-600" size={24} />
        </div>
        <h3 className="font-bold text-gray-900">Dr. {name}</h3>
        <p className="text-sm text-brand-600 font-medium">{doctor.specialty}</p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span>4.8</span>
          </div>
          {doctor.hospital && (
            <div className="flex items-center gap-1">
              <Building2 size={12} /> <span>{doctor.hospital.name}</span>
            </div>
          )}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-900">
            {formatMoney(doctor.consultationFee)}
          </span>
          <Link
            to={`/doctors/${doctor.id}`}
            className="text-brand-600 hover:text-brand-700 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
          >
            View <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
