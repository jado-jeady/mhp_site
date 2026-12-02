import { useState } from "react";
import {
  Search,
  Calendar,
  Clock,
  Stethoscope,
  Building2,
  FileText,
  Loader2,
} from "lucide-react";
import api from "../api/axios";
import { formatDate, formatTime } from "../utils/format";
import StatusBadge from "./StatusBadge";

export default function Track() {
  const [ref, setRef] = useState("");
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const track = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAppointment(null);
    try {
      const { data } = await api.get(
        `/appointments/${ref.trim().toUpperCase()}`,
      );
      setAppointment(data.data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "No appointment found with that reference."
          : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-16">
        <div className="container-x text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Track Your Appointment
          </h1>
          <p className="mt-3 text-gray-600">
            Enter your reference code to see the status of your booking.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container-x max-w-xl">
          <form onSubmit={track} className="flex gap-2">
            <input
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              placeholder="e.g. MHP-2025-12345"
              className="input flex-1 font-mono"
            />
            <button disabled={!ref.trim() || loading} className="btn-primary">
              {loading ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <Search size={16} />
              )}
              <span className="hidden sm:inline">Track</span>
            </button>
          </form>

          {error && (
            <div className="mt-6 bg-red-50 text-red-700 rounded-lg p-4 text-sm">
              {error}
            </div>
          )}

          {appointment && (
            <div className="mt-8 card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-gray-500">Reference</p>
                  <p className="font-mono font-bold text-brand-700">
                    {appointment.reference}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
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
                {appointment.notes && (
                  <div className="flex items-start gap-3">
                    <FileText
                      className="text-brand-600 flex-shrink-0 mt-0.5"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500">Notes</p>
                      <p className="text-sm">{appointment.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
