export default function EmptyState() {
  return (
    <div className="bg-white rounded-lg shadow p-10 text-center">
      <p className="text-lg font-semibold">No restaurants found 😕</p>
      <p className="text-sm text-gray-500 mt-2">
        Try changing your filters or search term
      </p>
    </div>
  );
}
