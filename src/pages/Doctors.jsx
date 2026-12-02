import { useEffect, useState } from "react";
import { Stethoscope, Search } from "lucide-react";
import api from "../api/axios";
import DoctorCard from "../components/DoctorCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import { SPECIALTIES } from "../utils/constants";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("");

  useEffect(() => {
    api
      .get("/doctors")
      .then((r) => {
        setDoctors(r.data.data);
        setFiltered(r.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let list = doctors;
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (d) =>
          d.user?.fullName?.toLowerCase().includes(s) ||
          d.specialty?.toLowerCase().includes(s),
      );
    }
    if (specialty) list = list.filter((d) => d.specialty === specialty);
    setFiltered(list);
  }, [q, specialty, doctors]);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-20">
        <div className="container-x text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-4">
            Our Doctors
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-4xl mx-auto">
            Verified doctors ready to help
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Every professional on our platform is licensed and committed to your
            wellbeing.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-x">
          <div className="grid md:grid-cols-[1fr_auto] gap-4 mb-10 max-w-3xl mx-auto">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="input pl-10"
                placeholder="Search by name or specialty…"
              />
            </div>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="input md:max-w-[220px]"
            >
              <option value="">All specialties</option>
              {SPECIALTIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={Stethoscope}
              title="No doctors found"
              description="Try adjusting your search."
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
