import { Check } from "lucide-react";

export default function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                  done
                    ? "bg-accent-500 text-white"
                    : active
                      ? "bg-brand-600 text-white ring-4 ring-brand-100"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {done ? <Check size={18} /> : i + 1}
              </div>
              <p
                className={`mt-2 text-xs font-medium text-center ${active ? "text-brand-700" : done ? "text-accent-600" : "text-gray-500"}`}
              >
                {step}
              </p>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-3 rounded ${done ? "bg-accent-500" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
