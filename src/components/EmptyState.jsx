export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-16">
      {Icon && (
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
          <Icon size={28} />
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      {description && (
        <p className="text-gray-500 text-sm mt-1 max-w-md mx-auto">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
