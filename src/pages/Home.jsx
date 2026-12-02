import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Award,
  HeartPulse,
  Sparkles,
  Building2,
  Stethoscope,
  Quote,
  Star,
  PhoneCall,
} from "lucide-react";
import api from "../api/axios";
import ServiceCard from "../components/ServiceCard";
import DoctorCard from "../components/DoctorCard";
import SectionHeading from "../components/SectionHeading";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/services"), api.get("/doctors")])
      .then(([s, d]) => {
        setServices(s.data.data);
        setDoctors(d.data.data.slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { icon: Users, value: "10K+", label: "Patients Served" },
    { icon: Stethoscope, value: "50+", label: "Verified Doctors" },
    { icon: Building2, value: "15+", label: "Partner Hospitals" },
    { icon: Award, value: "99%", label: "Satisfaction Rate" },
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      text: "Book appointments anytime, from anywhere in Rwanda.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Doctors",
      text: "All doctors are licensed and background-checked.",
    },
    {
      icon: HeartPulse,
      title: "Care That Cares",
      text: "Personalized health journey from booking to follow-up.",
    },
    {
      icon: Sparkles,
      title: "Modern Platform",
      text: "Digital-first experience with real-time updates.",
    },
  ];

  const testimonials = [
    {
      name: "Jado Dukundimana",
      role: "Telemedicine Developer",
      quote:
        "Outstanding service. They exceeded our expectations in every way.",
    },
    {
      name: "Dukuzwe Angelique",
      role: "Patient",
      quote: "Professional, reliable, and innovative. A pleasure to work with.",
    },
    {
      name: "Henock Murava",
      role: "Startup Founder",
      quote: "They helped transform our health experience. Highly recommended!",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-50 via-white to-purple-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-72 h-72 bg-brand-200 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl" />
        </div>
        <div className="container-x relative py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-5">
              <Sparkles size={14} /> Rwanda's Healthcare Network
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Quality healthcare,{" "}
              <span className="text-brand-600">right at your fingertips.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              Medical Healthcare Partners connects you with verified doctors and
              partner hospitals across Rwanda. Book appointments, track your
              care, and access quality healthcare all in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/book" className="btn-primary btn-lg">
                <CalendarCheck size={20} /> Book an Appointment
              </Link>
              <Link to="/doctors" className="btn-secondary btn-lg">
                Browse Doctors <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-accent-500" /> Licensed &
                Verified
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-accent-500" /> 24/7 Support
              </div>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center">
                  <CalendarCheck className="text-white" size={22} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Next Appointment</p>
                  <p className="text-xs text-gray-500">Confirmed today</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-brand-50 rounded-lg">
                  <div>
                    <p className="text-sm font-semibold">Dr. Angelique Uwase</p>
                    <p className="text-xs text-gray-500">Cardiologist</p>
                  </div>
                  <span className="text-xs bg-accent-500 text-white px-2 py-1 rounded">
                    Confirmed
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Date</span>
                  <span className="font-medium">Tomorrow, 10:00 AM</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Hospital</span>
                  <span className="font-medium">King Faisal</span>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full opacity-20 blur-xl" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-y border-gray-100">
        <div className="container-x py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <div className="w-12 h-12 rounded-full bg-brand-50 mx-auto flex items-center justify-center mb-2">
                <Icon className="text-brand-600" size={22} />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900">
                {value}
              </p>
              <p className="text-xs md:text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Healthcare, reimagined for Rwanda"
            description="We're building the bridge between patients and providers with technology that puts care first."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-brand-600" size={26} />
                </div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title="Comprehensive care, personalized for you"
            description="From consultations to partnerships, we cover the full healthcare spectrum."
          />
          {loading ? (
            <LoadingSpinner label="Loading services…" />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/services" className="btn-secondary btn-lg">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors preview */}
      <section className="py-20 bg-gray-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Meet Our Doctors"
            title="Verified professionals you can trust"
            description="Every doctor on our platform is licensed, vetted, and committed to your wellbeing."
          />
          {loading ? (
            <LoadingSpinner label="Loading doctors…" />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/doctors" className="btn-secondary btn-lg">
              Browse All Doctors <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by patients across Rwanda"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-6">
                <Quote className="text-brand-600 mb-3" size={28} />
                <p className="text-gray-700 mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-semibold text-sm">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-brand-600 to-brand-900 text-white">
        <div className="container-x text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to take charge of your health?
          </h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Book an appointment in less than a minute. No signup required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/book"
              className="btn bg-white text-brand-700 hover:bg-gray-100 btn-lg"
            >
              <CalendarCheck size={20} /> Book Appointment
            </Link>
            <Link
              to="/contact"
              className="btn border-2 border-white text-white hover:bg-white/10 btn-lg"
            >
              <PhoneCall size={20} /> Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
