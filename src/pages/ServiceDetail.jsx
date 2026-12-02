import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  CheckCircle2,
  Loader2,
  Sparkles,
  Clock,
  Users,
  FileText,
  Send,
} from "lucide-react";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatShortDate } from "../utils/format";

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    location: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    api
      .get(`/services/${slug}`)
      .then((r) => setService(r.data.data))
      .finally(() => setLoading(false));
  }, [slug]);

  const submitRegistration = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/services/${slug}/register`, form);
      setRegistered(true);
      toast.success("Registration received!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!service)
    return (
      <div className="container-x py-20 text-center">Service not found.</div>
    );

  const isDeadlinePassed =
    service.registrationDeadline &&
    new Date(service.registrationDeadline) < new Date();

  const isCampaign = service.requiresRegistration;

  return (
    <>
      {/* Banner */}
      <section className="relative bg-gradient-to-br from-brand-600 to-brand-900 text-white overflow-hidden">
        {service.bannerUrl && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={service.bannerUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="container-x relative py-16">
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-sm text-blue-200 hover:text-white mb-6"
          >
            <ArrowLeft size={16} /> Back to services
          </Link>
          <div className="flex items-center gap-2 mb-3">
            {isCampaign && (
              <span className="inline-flex items-center gap-1 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                <Sparkles size={12} /> Campaign
              </span>
            )}
            {service.category && (
              <span className="inline-flex bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                {service.category}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl">
            {service.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-blue-100">
            {service.startDate && (
              <span className="flex items-center gap-1">
                <Calendar size={16} /> Starts{" "}
                {formatShortDate(service.startDate)}
              </span>
            )}
            {service.endDate && (
              <span className="flex items-center gap-1">
                <Clock size={16} /> Ends {formatShortDate(service.endDate)}
              </span>
            )}
            {service.registrationDeadline && (
              <span className="flex items-center gap-1">
                <Users size={16} /> Register by{" "}
                {formatShortDate(service.registrationDeadline)}
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {isCampaign ? (
              <a
                href="#register"
                className="btn bg-white text-brand-700 hover:bg-gray-100 btn-lg"
              >
                <Sparkles size={18} /> {service.ctaLabel || "Register Now"}
              </a>
            ) : (
              <button
                onClick={() => navigate(`/book?serviceId=${service.id}`)}
                className="btn bg-white text-brand-700 hover:bg-gray-100 btn-lg"
              >
                <Calendar size={18} /> {service.ctaLabel || "Book Appointment"}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Long description */}
      <section className="py-16 bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FileText size={22} className="text-brand-600" /> About this
              service
            </h2>
            <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
              {service.longDescription || service.description}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card p-6 bg-brand-50 border-brand-100">
              <h3 className="font-bold mb-3">Service Snapshot</h3>
              <ul className="space-y-2 text-sm">
                {service.category && (
                  <li className="flex justify-between">
                    <span className="text-gray-500">Category</span>
                    <span className="font-medium">{service.category}</span>
                  </li>
                )}
                {service.startDate && (
                  <li className="flex justify-between">
                    <span className="text-gray-500">Starts</span>
                    <span className="font-medium">
                      {formatShortDate(service.startDate)}
                    </span>
                  </li>
                )}
                {service.endDate && (
                  <li className="flex justify-between">
                    <span className="text-gray-500">Ends</span>
                    <span className="font-medium">
                      {formatShortDate(service.endDate)}
                    </span>
                  </li>
                )}
                {service.registrationDeadline && (
                  <li className="flex justify-between">
                    <span className="text-gray-500">Deadline</span>
                    <span className="font-medium">
                      {formatShortDate(service.registrationDeadline)}
                    </span>
                  </li>
                )}
                <li className="flex justify-between">
                  <span className="text-gray-500">Type</span>
                  <span className="font-medium capitalize">
                    {isCampaign ? "Registration" : "Appointment"}
                  </span>
                </li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="font-bold mb-2">Need help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Talk to our team if you have questions.
              </p>
              <Link to="/contact" className="btn-secondary w-full">
                Contact Us
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Registration form for campaign services */}
      {isCampaign && (
        <section id="register" className="py-16 bg-gray-50">
          <div className="container-x max-w-2xl">
            {registered ? (
              <div className="card p-8 text-center">
                <CheckCircle2
                  className="text-accent-500 mx-auto mb-4"
                  size={48}
                />
                <h2 className="text-2xl font-bold mb-2">
                  Registration received!
                </h2>
                <p className="text-gray-600">
                  Check your email for confirmation. Our team will be in touch.
                </p>
              </div>
            ) : isDeadlinePassed ? (
              <div className="card p-8 text-center bg-yellow-50 border-yellow-200">
                <h2 className="text-xl font-bold text-yellow-900 mb-2">
                  Registration closed
                </h2>
                <p className="text-yellow-800">
                  The deadline for this service has passed.
                </p>
              </div>
            ) : (
              <div className="card p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-1">
                  Register for this service
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Fill in your details to secure your spot.
                </p>

                <form onSubmit={submitRegistration} className="space-y-4">
                  <div>
                    <label className="label">Full Name *</label>
                    <input
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      className="input"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Email *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Phone *</label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="input"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Age</label>
                      <input
                        type="number"
                        value={form.age}
                        onChange={(e) =>
                          setForm({ ...form, age: e.target.value })
                        }
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Location</label>
                      <input
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                        className="input"
                        placeholder="District / Sector"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Notes (optional)</label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="input"
                      placeholder="Anything we should know?"
                    />
                  </div>
                  <button disabled={submitting} className="btn-primary w-full">
                    {submitting ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />{" "}
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Complete Registration
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
