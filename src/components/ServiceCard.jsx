import * as LucideIcons from "lucide-react";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index }) {
  const iconName = service.icon
    ? service.icon
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join("")
    : null;
  const Icon = (iconName && LucideIcons[iconName]) || CheckCircle;

  const colors = [
    "from-blue-500 to-blue-700",
    "from-purple-500 to-purple-700",
    "from-emerald-500 to-emerald-700",
    "from-orange-500 to-orange-700",
    "from-pink-500 to-pink-700",
    "from-cyan-500 to-cyan-700",
  ];
  const gradient = colors[index % colors.length];

  return (
    <Link
      to={`/services/${service.slug}`}
      className="card p-7 hover:shadow-lg hover:-translate-y-1 transition-all group block"
    >
      <div className="flex items-start justify-between mb-5">
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}
        >
          <Icon size={26} />
        </div>
        {service.requiresRegistration && (
          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-[10px] font-bold uppercase">
            <Sparkles size={10} /> Campaign
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
        {service.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
        Learn more <ArrowRight size={14} />
      </span>
    </Link>
  );
}
