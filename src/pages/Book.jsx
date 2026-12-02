import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Stethoscope,
  Building2,
  Calendar,
  User,
  Check,
  ArrowRight,
  ArrowLeft,
  Clock,
  Loader2,
  Search,
} from "lucide-react";
import api from "../api/axios";
import StepIndicator from "../components/StepIndicator";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import { formatTime, formatShortDate } from "../utils/format";

const STEPS = ["Service", "Doctor", "Time Slot", "Your Details"];

export default function Book() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [step, setStep] = useState(0);
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedService, setSelectedService] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [slotLoading, setSlotLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [details, setDetails] = useState({
    fullName: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Preselect doctor from ?doctorId=
  useEffect(() => {
    Promise.all([api.get("/services"), api.get("/doctors")])
      .then(([s, d]) => {
        setServices(s.data.data);
        setDoctors(d.data.data);
        const docId = params.get("doctorId");
        if (docId) {
          const doc = d.data.data.find((x) => x.id === docId);
          if (doc) {
            setSelectedDoctor(doc);
            setStep(2); // skip to slot
          }
        }
      })
      .finally(() => setLoading(false));
  }, [params]);

  // Fetch slots when doctor+date ready
  useEffect(() => {
    if (!selectedDoctor || !selectedDate) return;
    setSlotLoading(true);
    setSelectedSlot(null);
    api
      .get(`/doctors/${selectedDoctor.id}/slots?date=${selectedDate}`)
      .then((r) => setSlots(r.data.data))
      .catch(() => toast.error("Failed to load slots"))
      .finally(() => setSlotLoading(false));
  }, [selectedDoctor, selectedDate]);

  const filteredDoctors = selectedService ? doctors : doctors;

  const nextDates = () => {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      arr.push(d.toISOString().slice(0, 10));
    }
    return arr;
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      const { data } = await api.post("/appointments", {
        doctorId: selectedDoctor.id,
        serviceId: selectedService?.id || null,
        appointmentDate: selectedDate,
        startTime: selectedSlot.startTime,
        notes: details.notes,
        fullName: details.fullName,
        phone: details.phone,
        email: details.email,
      });
      toast.success("Appointment booked!");
      navigate(`/booking/${data.data.reference}`);
    } catch (e) {
      toast.error(e.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  const canProceed = () => {
    if (step === 0) return true; // service optional
    if (step === 1) return !!selectedDoctor;
    if (step === 2) return !!selectedSlot;
    if (step === 3) return details.fullName && details.phone && details.email;
    return false;
  };

  if (loading) return <LoadingSpinner label="Loading booking form…" />;

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-12">
        <div className="container-x text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Book an Appointment
          </h1>
          <p className="mt-2 text-gray-600">
            Takes less than a minute. No signup required.
          </p>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container-x max-w-4xl">
          <StepIndicator steps={STEPS} current={step} />

          <div className="card p-6 md:p-8">
            {/* Step 0: Service */}
            {step === 0 && (
              <div>
                <h2 className="text-xl font-bold mb-1">
                  What can we help you with?
                </h2>
                <p className="text-sm text-gray-500 mb-5">
                  Optional, skip if you're not sure.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setStep(1);
                    }}
                    className={`p-4 text-left rounded-lg border-2 transition-all ${
                      !selectedService
                        ? "border-brand-600 bg-brand-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <p className="font-semibold">General Consultation</p>
                    <p className="text-xs text-gray-500 mt-1">
                      I just need to see a doctor
                    </p>
                  </button>
                  {services.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedService(s);
                        setStep(1);
                      }}
                      className={`p-4 text-left rounded-lg border-2 transition-all ${
                        selectedService?.id === s.id
                          ? "border-brand-600 bg-brand-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {s.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Doctor */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold mb-1">Choose your doctor</h2>
                <p className="text-sm text-gray-500 mb-5">
                  All doctors are verified professionals.
                </p>
                {filteredDoctors.length === 0 ? (
                  <EmptyState icon={Stethoscope} title="No doctors available" />
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
                    {filteredDoctors.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setSelectedDoctor(d)}
                        className={`p-4 text-left rounded-lg border-2 transition-all flex gap-3 ${
                          selectedDoctor?.id === d.id
                            ? "border-brand-600 bg-brand-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="w-12 h-12 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {d.photoUrl ? (
                            <img
                              src={d.photoUrl}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Stethoscope size={20} className="text-brand-600" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm">
                            Dr. {d.user?.fullName}
                          </p>
                          <p className="text-xs text-brand-600">
                            {d.specialty}
                          </p>
                          {d.hospital && (
                            <p className="text-xs text-gray-500 truncate">
                              {d.hospital.name}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Slot */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold mb-1">Pick a date & time</h2>
                <p className="text-sm text-gray-500 mb-5">
                  Available slots are shown in real time.
                </p>

                <label className="label">Select date</label>
                <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 mb-6">
                  {nextDates().map((d) => {
                    const dt = new Date(d);
                    return (
                      <button
                        key={d}
                        onClick={() => setSelectedDate(d)}
                        className={`p-2 rounded-lg border-2 text-center transition-all ${
                          selectedDate === d
                            ? "border-brand-600 bg-brand-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <p className="text-[10px] uppercase text-gray-500">
                          {dt.toLocaleDateString("en", { weekday: "short" })}
                        </p>
                        <p className="text-sm font-bold">{dt.getDate()}</p>
                        <p className="text-[10px] text-gray-500">
                          {dt.toLocaleDateString("en", { month: "short" })}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {selectedDate && (
                  <>
                    <label className="label">Available times</label>
                    {slotLoading ? (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Loader2 className="animate-spin" size={16} /> Loading…
                      </div>
                    ) : slots.length === 0 ? (
                      <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">
                        No slots on this day. Please try another date.
                      </p>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {slots.map((s) => (
                          <button
                            key={s.startTime}
                            disabled={!s.available}
                            onClick={() => setSelectedSlot(s)}
                            className={`p-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                              !s.available
                                ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed line-through"
                                : selectedSlot?.startTime === s.startTime
                                  ? "border-brand-600 bg-brand-600 text-white"
                                  : "border-gray-200 hover:border-brand-300"
                            }`}
                          >
                            {formatTime(s.startTime)}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold mb-1">Your details</h2>
                <p className="text-sm text-gray-500 mb-5">
                  We'll send your confirmation to this email.
                </p>

                <div className="bg-brand-50 rounded-lg p-4 mb-6 text-sm">
                  <p className="font-semibold mb-2">Booking summary</p>
                  <div className="space-y-1 text-gray-600">
                    <p>
                      Doctor:{" "}
                      <strong className="text-gray-900">
                        Dr. {selectedDoctor.user?.fullName}
                      </strong>
                    </p>
                    <p>Specialty: {selectedDoctor.specialty}</p>
                    <p>
                      Date:{" "}
                      <strong className="text-gray-900">
                        {formatShortDate(selectedDate)}
                      </strong>
                    </p>
                    <p>
                      Time:{" "}
                      <strong className="text-gray-900">
                        {formatTime(selectedSlot.startTime)} –{" "}
                        {formatTime(selectedSlot.endTime)}
                      </strong>
                    </p>
                    {selectedService && <p>Service: {selectedService.title}</p>}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="label">Full Name *</label>
                    <input
                      value={details.fullName}
                      onChange={(e) =>
                        setDetails({ ...details, fullName: e.target.value })
                      }
                      className="input"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Phone *</label>
                      <input
                        value={details.phone}
                        onChange={(e) =>
                          setDetails({ ...details, phone: e.target.value })
                        }
                        className="input"
                        placeholder="+250 7XX XXX XXX"
                      />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input
                        type="email"
                        value={details.email}
                        onChange={(e) =>
                          setDetails({ ...details, email: e.target.value })
                        }
                        className="input"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Notes (optional)</label>
                    <textarea
                      rows={3}
                      value={details.notes}
                      onChange={(e) =>
                        setDetails({ ...details, notes: e.target.value })
                      }
                      className="input"
                      placeholder="Anything the doctor should know?"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex items-center justify-between gap-3 pt-6 border-t border-gray-100">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="btn-ghost disabled:opacity-30"
              >
                <ArrowLeft size={16} /> Back
              </button>

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="btn-primary disabled:opacity-50"
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={!canProceed() || submitting}
                  className="btn-primary disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" size={16} /> Booking…
                    </>
                  ) : (
                    <>
                      <Check size={16} /> Confirm Booking
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
