import { useState } from "react";
import {
  Handshake,
  Loader2,
  CheckCircle2,
  Building2,
  Users,
  TrendingUp,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../api/axios";

export default function Partnership() {
  const [form, setForm] = useState({
    hospitalName: "",
    contactPerson: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/partnerships", form);
      setSent(true);
      toast.success("Application submitted!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: Users,
      title: "Reach More Patients",
      text: "Get discovered by thousands of patients searching for care.",
    },
    {
      icon: TrendingUp,
      title: "Grow Your Practice",
      text: "Streamlined booking = more appointments, less admin work.",
    },
    {
      icon: Building2,
      title: "Digital Tools",
      text: "Manage schedules, appointments, and patient flow in one place.",
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-16">
        <div className="container-x text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-4">
            <Handshake size={14} /> Partnership
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Become a partner hospital
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Join our growing network of trusted healthcare providers across
            Rwanda.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-x">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6 text-center">
                <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-brand-600" size={26} />
                </div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            {sent ? (
              <div className="card p-8 text-center">
                <CheckCircle2
                  className="text-accent-500 mx-auto mb-4"
                  size={48}
                />
                <h2 className="text-2xl font-bold mb-2">
                  Application received!
                </h2>
                <p className="text-gray-600">
                  Our team will review your request and reach out within 2
                  business days.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({
                      hospitalName: "",
                      contactPerson: "",
                      email: "",
                      phone: "",
                      message: "",
                    });
                  }}
                  className="btn-secondary mt-6"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <div className="card p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-1">
                  Apply for partnership
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Fill in your details, we'll be in touch shortly.
                </p>

                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="label">Hospital / Clinic name *</label>
                    <input
                      required
                      value={form.hospitalName}
                      onChange={(e) =>
                        setForm({ ...form, hospitalName: e.target.value })
                      }
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">Contact person *</label>
                    <input
                      required
                      value={form.contactPerson}
                      onChange={(e) =>
                        setForm({ ...form, contactPerson: e.target.value })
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
                  <div>
                    <label className="label">Message (optional)</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="input"
                      placeholder="Tell us about your institution…"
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
                        <Handshake size={16} /> Submit Application
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
