import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  MessageSquare,
  Clock,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../api/axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/enquiries", form);
      toast.success("Message sent! We will be in touch.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-16">
        <div className="container-x text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Get in touch
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or want to partner with us? We'd love to hear from
            you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  value: "Remera, Gasabo, Kigali, Rwanda",
                },
                {
                  icon: Mail,
                  title: "Email",
                  value: "support@medicalpartners.rw",
                  href: "mailto:support@medicalpartners.rw",
                },
                {
                  icon: Phone,
                  title: "Phone",
                  value: "(+250) 788 790 149",
                  href: "tel:+250788790149",
                },
                {
                  icon: Clock,
                  title: "Hours",
                  value: "Mon–Fri, 8:00 AM – 6:00 PM",
                },
              ].map(({ icon: Icon, title, value, href }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-brand-600" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{title}</p>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-gray-900 hover:text-brand-600"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-gray-900">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
              <MessageSquare size={22} className="text-brand-600" /> Send us a
              message
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              We typically reply within a few hours.
            </p>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="label">Your name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  <label className="label">Phone</label>
                  <input
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="input"
                  />
                </div>
              </div>
              <div>
                <label className="label">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="input"
                />
              </div>
              <button disabled={submitting} className="btn-primary w-full">
                {submitting ? (
                  <>
                    <Loader2 className="animate-spin" size={16} /> Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
