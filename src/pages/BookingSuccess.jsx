import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  Calendar,
  Clock,
  Stethoscope,
  Building2,
  Copy,
  ArrowRight,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatDate, formatTime } from "../utils/format";

export default function BookingSuccess() {
  const { reference } = useParams();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/appointments/${reference}`)
      .then((r) => setAppointment(r.data.data))
      .finally(() => setLoading(false));
  }, [reference]);

  const copyRef = () => {
    navigator.clipboard.writeText(reference);
    toast.success("Reference copied!");
  };

  if (loading) return <LoadingSpinner />;
  if (!appointment)
    return (
      <div className="container-x py-20 text-center">
        Appointment not found.
      </div>
    );

  return (
    <section className="py-16 bg-gray-50 min-h-[70vh]">
      <div className="container-x max-w-2xl">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-accent-600" size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Appointment Booked!
          </h1>
          <p className="text-gray-600 mt-2">
            A confirmation email has been sent to you.
          </p>
        </div>

        <div className="card p-6">
          <div className="text-center mb-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Your reference
            </p>
            <div className="inline-flex items-center gap-2 bg-brand-50 px-4 py-2 rounded-lg">
              <span className="font-mono text-lg font-bold text-brand-700">
                {appointment.reference}
              </span>
              <button
                onClick={copyRef}
                className="text-brand-600 hover:text-brand-700"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-4 border-t border-gray-100 pt-6">
            <div className="flex items-start gap-3">
              <Stethoscope
                className="text-brand-600 flex-shrink-0 mt-0.5"
                size={18}
              />
              <div>
                <p className="text-xs text-gray-500">Doctor</p>
                <p className="font-semibold">
                  Dr. {appointment.doctor?.user?.fullName}
                </p>
                <p className="text-xs text-gray-500">
                  {appointment.doctor?.specialty}
                </p>
              </div>
            </div>
            {appointment.doctor?.hospital && (
              <div className="flex items-start gap-3">
                <Building2
                  className="text-brand-600 flex-shrink-0 mt-0.5"
                  size={18}
                />
                <div>
                  <p className="text-xs text-gray-500">Hospital</p>
                  <p className="font-semibold">
                    {appointment.doctor.hospital.name}
                  </p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3">
              <Calendar
                className="text-brand-600 flex-shrink-0 mt-0.5"
                size={18}
              />
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="font-semibold">
                  {formatDate(appointment.appointmentDate)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                className="text-brand-600 flex-shrink-0 mt-0.5"
                size={18}
              />
              <div>
                <p className="text-xs text-gray-500">Time</p>
                <p className="font-semibold">
                  {formatTime(appointment.startTime)} –{" "}
                  {formatTime(appointment.endTime)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 bg-yellow-50 rounded-lg p-4 text-sm">
            <p className="font-semibold text-yellow-900">Save your reference</p>
            <p className="text-yellow-800 mt-1">
              Use{" "}
              <span className="font-mono font-bold">
                {appointment.reference}
              </span>{" "}
              to track or manage this appointment.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link to="/track" className="btn-secondary flex-1 justify-center">
            Track Appointment
          </Link>
          <Link to="/" className="btn-primary flex-1 justify-center">
            Back Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
