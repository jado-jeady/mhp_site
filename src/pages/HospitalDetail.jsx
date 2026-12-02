import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Building2,
  MapPin,
  Mail,
  Phone,
  ArrowLeft,
  Stethoscope,
  CalendarCheck,
} from "lucide-react";
import api from "../api/axios";
import DoctorCard from "../components/DoctorCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function HospitalDetail() {
  const { id } = useParams();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/hospitals/${id}`)
      .then((r) => setHospital(r.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!hospital)
    return (
      <div className="container-x py-20 text-center">Hospital not found.</div>
    );

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-14">
        <div className="container-x">
          <Link
            to="/hospitals"
            className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 mb-6"
          >
            <ArrowLeft size={16} /> Back to hospitals
          </Link>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
              {hospital.logoUrl ? (
                <img
                  src={hospital.logoUrl}
                  alt={hospital.name}
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <Building2 className="text-brand-600" size={32} />
              )}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {hospital.name}
              </h1>
              <p className="text-brand-600 capitalize mt-1">
                {hospital.type.replace("_", " ")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                {hospital.district && (
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {hospital.district}
                  </span>
                )}
                {hospital.contactEmail && (
                  <span className="flex items-center gap-1">
                    <Mail size={14} /> {hospital.contactEmail}
                  </span>
                )}
                {hospital.contactPhone && (
                  <span className="flex items-center gap-1">
                    <Phone size={14} /> {hospital.contactPhone}
                  </span>
                )}
              </div>
              <Link to="/book" className="btn-primary mt-5">
                <CalendarCheck size={16} /> Book with a doctor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {hospital.description && (
        <section className="py-12 bg-white">
          <div className="container-x max-w-4xl">
            <h2 className="text-xl font-bold mb-3">About {hospital.name}</h2>
            <p className="text-gray-600 leading-relaxed">
              {hospital.description}
            </p>
          </div>
        </section>
      )}

      <section className="py-12 bg-gray-50">
        <div className="container-x">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Stethoscope size={22} className="text-brand-600" /> Doctors at this
            hospital
          </h2>
          {hospital.doctors?.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hospital.doctors.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              No doctors listed yet for this hospital.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
