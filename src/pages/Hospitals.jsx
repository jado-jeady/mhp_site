import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Search, Handshake } from "lucide-react";
import api from "../api/axios";
import HospitalCard from "../components/HospitalCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

export default function Hospitals() {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    api
      .get("/hospitals")
      .then((r) => {
        setItems(r.data.data);
        setFiltered(r.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!q.trim()) return setFiltered(items);
    const s = q.toLowerCase();
    setFiltered(
      items.filter(
        (h) =>
          h.name.toLowerCase().includes(s) ||
          h.district?.toLowerCase().includes(s) ||
          h.type?.toLowerCase().includes(s),
      ),
    );
  }, [q, items]);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-purple-50 py-20">
        <div className="container-x text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-4">
            Partner Network
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-4xl mx-auto">
            Our partner hospitals & clinics
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Trusted institutions across Rwanda committed to delivering quality
            care through our platform.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-x">
          <div className="max-w-md mx-auto mb-10 relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="input pl-10"
              placeholder="Search hospitals by name, district, or type…"
            />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No hospitals found"
              description={
                q
                  ? "Try a different search."
                  : "Partner hospitals will appear here once added."
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((h) => (
                <HospitalCard key={h.id} hospital={h} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-brand-50">
        <div className="container-x text-center">
          <Handshake size={40} className="mx-auto text-brand-600 mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold">
            Want to become a partner hospital?
          </h2>
          <p className="mt-3 text-gray-600">
            Join our growing network and reach more patients.
          </p>
          <Link
            to="/partnership"
            className="btn-primary btn-lg mt-6 inline-flex"
          >
            Apply for Partnership
          </Link>
        </div>
      </section>
    </>
  );
}
