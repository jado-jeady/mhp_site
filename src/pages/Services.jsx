import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase } from "lucide-react";
import api from "../api/axios";
import ServiceCard from "../components/ServiceCard";
import SectionHeading from "../components/SectionHeading";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/services")
      .then((r) => setServices(r.data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-20">
        <div className="container-x text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-4">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-4xl mx-auto">
            Comprehensive healthcare solutions
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Empowering Rwanda's healthcare system through innovation,
            collaboration, and care.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-x">
          {loading ? (
            <LoadingSpinner />
          ) : services.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No services available yet"
              description="Check back soon -> we're preparing exciting services for you."
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-brand-600 to-brand-900 text-white">
        <div className="container-x text-center">
          <h2 className="text-3xl font-bold">Need one of these services?</h2>
          <p className="mt-3 text-lg text-blue-100">
            Book an appointment, It takes less than a minute.
          </p>
          <Link
            to="/book"
            className="btn bg-white text-brand-700 hover:bg-gray-100 btn-lg mt-6 inline-flex"
          >
            Book Appointment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
