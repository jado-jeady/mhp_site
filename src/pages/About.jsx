import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  HeartHandshake,
  Lightbulb,
  Users,
  Award,
  ArrowRight,
  MapPin,
  Building2,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  const values = [
    {
      icon: HeartHandshake,
      title: "Patient First",
      text: "Every decision starts with what's best for the patient.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Safety",
      text: "Verified doctors, secure platform, transparent pricing.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      text: "Technology that solves real healthcare challenges.",
    },
    {
      icon: Users,
      title: "Partnership",
      text: "We grow stronger by working with hospitals and communities.",
    },
  ];

  const milestones = [
    {
      year: "2025",
      title: "Founded",
      text: "Medical Healthcare Partners Ltd was established in Remera, Gasabo.",
    },
    {
      year: "2025",
      title: "HealthConnect App",
      text: "Launched our flagship Android app for consultations and scheduling.",
    },
    {
      year: "2025",
      title: "Hospital Network",
      text: "Onboarded partner hospitals and clinics across Kigali.",
    },
    {
      year: "Next",
      title: "Nationwide",
      text: "Expanding services to all provinces of Rwanda and beyond.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-20">
        <div className="container-x text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-4">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-4xl mx-auto leading-tight">
            Transforming healthcare access across Rwanda
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            We are a Rwandan company committed to bridging the gap between
            patients and quality healthcare through technology, partnership, and
            care.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold text-brand-600 uppercase">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
              Born from a need to do better
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Medical Healthcare Partners Ltd was founded in January 2025 and
                headquartered in Remera, Gasabo. We bring together a
                multidisciplinary team of experts in health administration, IT,
                clinical systems, and healthcare marketing.
              </p>
              <p>
                We've developed the{" "}
                <strong className="text-gray-900">HealthConnect</strong> Android
                app to simplify patient consultations, medication access, and
                appointment scheduling, making healthcare more accessible and
                efficient for everyone.
              </p>
              <p>
                Our mission is simple: bring quality healthcare within reach of
                every Rwandan, regardless of where they live.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary">
                Explore Services <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="bg-gradient-to-br from-brand-600 to-brand-900 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-6">At a Glance</h3>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Headquarters",
                  value: "Remera, Gasabo, Kigali",
                },
                { icon: Building2, label: "Founded", value: "January 2025" },
                {
                  icon: Stethoscope,
                  label: "Focus",
                  value: "Digital Healthcare",
                },
                {
                  icon: Award,
                  label: "Status",
                  value: "Registered Rwandan Company",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 pb-3 border-b border-white/10 last:border-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200">{label}</p>
                    <p className="font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container-x grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <div className="w-14 h-14 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center mb-5">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To democratize access to quality healthcare in Rwanda by
              connecting patients with verified doctors and hospitals through an
              efficient, technology-driven platform.
            </p>
          </div>
          <div className="card p-8">
            <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              A Rwanda where every citizen can access the care they need, when
              they need it , from the comfort of their home or community.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Our Values" title="What we stand for" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 mx-auto flex items-center justify-center mb-4">
                  <Icon className="text-brand-600" size={28} />
                </div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gray-50">
        <div className="container-x">
          <SectionHeading eyebrow="Journey" title="Our story so far" />
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-6 pb-8 last:pb-0 relative">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-brand-200 mt-2" />
                  )}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-semibold text-brand-600">
                    {m.year}
                  </p>
                  <h4 className="text-lg font-bold">{m.title}</h4>
                  <p className="text-gray-600 text-sm mt-1">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our People"
            title="Meet the team behind the care"
            description="A multidisciplinary team of health professionals, engineers, and administrators committed to your wellbeing."
          />

          {/* Chairman featured */}
          <div className="flex flex-col items-center text-center mb-14">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-br from-brand-500 to-brand-900 rounded-2xl rotate-3" />
              <img
                src="/team/chairman.png"
                alt="Macfin Jean Bosco Harelmana"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover shadow-xl"
              />
            </div>
            <h3 className="mt-5 text-xl font-bold text-gray-900">
              MACFIN Jean Bosco HARELIMANA
            </h3>
            <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mt-1">
              Chairman
            </p>
          </div>

          {/* Rest of team grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Mr. Damien NYABYENDA",
                role: "Managing Director",
                photo: "/team/chairman.png",
              },
              {
                name: "Mr. Christian BANGUKUNZI",
                role: "Customer Outreach Coordinator",
                photo: "/team/chairman.png",
              },
              {
                name: "Mrs. Clarisse MWARI",
                role: "Public Health Senior Nurse",
                photo: "/team/chairlady.png",
              },
              {
                name: "Mr. Musirimu NTAGOMWA Eric",
                role: "Senior Nurse",
                photo: "/team/chairman.png",
              },
              {
                name: "Mrs. Illuminée UWERA",
                role: "Registered Psychiatric Nurse",
                photo: "/team/chairman.png",
              },
              {
                name: "Mrs. Eugenie MUGANGA",
                role: "Home Healthcare Nurse",
                photo: "/team/chairman.png",
              },
              {
                name: "Mr. Patrick NTAKIRUTIMANA",
                role: "IT Engineer",
                photo: "/team/chairman.png",
              },
              {
                name: "Jean de Dieu NZARAMIYIMANA",
                role: "IT Engineer",
                photo: "/team/chairman.png",
              },
              {
                name: "Chadrack MUKUNZI",
                role: "Graphics Designer",
                photo: "/team/chairman.png",
              },
            ].map((m) => (
              <div key={m.name} className="text-center group">
                <div className="relative mx-auto w-full aspect-square max-w-[200px] overflow-hidden rounded-xl border-4 border-gray-100 group-hover:border-brand-200 transition-colors">
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="mt-3 text-sm font-bold text-gray-900">
                  {m.name}
                </h4>
                <p className="text-xs text-brand-600 mt-0.5">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-brand-600 to-brand-900 text-white">
        <div className="container-x text-center">
          <h2 className="text-3xl font-bold">
            Ready to experience better healthcare?
          </h2>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/book"
              className="btn bg-white text-brand-700 hover:bg-gray-100 btn-lg"
            >
              Book Appointment
            </Link>
            <Link
              to="/doctors"
              className="btn border-2 border-white text-white hover:bg-white/10 btn-lg"
            >
              Browse Doctors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
