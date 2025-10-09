export default function Unauthorized() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold text-red-500">Access Denied</h1>
      <p className="mt-2 text-gray-700">
        You do not have permission to view this page.
      </p>
      <button
        onClick={() => window.history.back()}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">Go Back</button>
    </div>
  );
}
