import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Stethoscope,
  Building2,
  Star,
  BadgeCheck,
  Clock,
  CalendarCheck,
  FileText,
  Award,
} from "lucide-react";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatMoney, formatTime } from "../utils/format";
import { DAYS as DAY_NAMES } from "../utils/constants";

export default function DoctorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/doctors/${id}`)
      .then((r) => setDoctor(r.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!doctor)
    return (
      <div className="container-x py-20 text-center">Doctor not found.</div>
    );

  const name = doctor.user?.fullName || "Doctor";

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-14">
        <div className="container-x">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 mb-6"
          >
            <ArrowLeft size={16} /> Back to doctors
          </Link>
          <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-start">
            <div className="w-24 h-24 rounded-2xl bg-white shadow-sm overflow-hidden flex items-center justify-center flex-shrink-0">
              {doctor.photoUrl ? (
                <img
                  src={doctor.photoUrl}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Stethoscope className="text-brand-600" size={36} />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-3xl font-bold text-gray-900">Dr. {name}</h1>
                <BadgeCheck className="text-brand-600" size={22} />
              </div>
              <p className="text-brand-600 font-medium">{doctor.specialty}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />{" "}
                  4.8 rating
                </span>
                {doctor.hospital && (
                  <span className="flex items-center gap-1">
                    <Building2 size={14} /> {doctor.hospital.name}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Award size={14} /> {formatMoney(doctor.consultationFee)}
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate(`/book?doctorId=${doctor.id}`)}
              className="btn-primary btn-lg"
            >
              <CalendarCheck size={18} /> Book Appointment
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {doctor.bio && (
              <div>
                <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <FileText size={18} className="text-brand-600" /> About
                </h2>
                <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
              </div>
            )}

            <div>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Clock size={18} className="text-brand-600" /> Weekly
                Availability
              </h2>
              {doctor.availabilities?.length ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {doctor.availabilities.map((a) => (
                    <div key={a.id} className="card p-3 text-sm">
                      <p className="font-semibold">{DAY_NAMES[a.dayOfWeek]}</p>
                      <p className="text-xs text-gray-500">
                        {formatTime(a.startTime)} – {formatTime(a.endTime)}
                      </p>
                      <p className="text-xs text-brand-600 mt-1">
                        {a.slotDurationMinutes}-min slots
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No availability set.</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-6">
              <h3 className="font-bold mb-3">Quick Info</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-500">Specialty</span>
                  <span className="font-medium">{doctor.specialty}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500">Consultation</span>
                  <span className="font-medium">
                    {formatMoney(doctor.consultationFee)}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500">Hospital</span>
                  <span className="font-medium">
                    {doctor.hospital?.name || "Private"}
                  </span>
                </li>
                {doctor.licenseNumber && (
                  <li className="flex justify-between">
                    <span className="text-gray-500">License</span>
                    <span className="font-medium">{doctor.licenseNumber}</span>
                  </li>
                )}
              </ul>
            </div>
            <div className="card p-6 bg-brand-50 border-brand-100">
              <h3 className="font-bold mb-2">Ready to book?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Pick a slot that works for you.
              </p>
              <button
                onClick={() => navigate(`/book?doctorId=${doctor.id}`)}
                className="btn-primary w-full"
              >
                <CalendarCheck size={16} /> Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
