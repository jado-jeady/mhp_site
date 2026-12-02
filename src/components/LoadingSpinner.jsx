import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ label = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      <Loader2 className="animate-spin text-brand-600" size={32} />
      <p className="mt-3 text-sm">{label}</p>
    </div>
  );
}
