import { useLocation, useNavigate } from "react-router-dom";

export default function PhotoResult() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="flex justify-center items-center h-screen">
        No photo found
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h2 className="text-2xl font-bold mb-4">Captured Photo</h2>

      <img
        src={state}
        alt="Captured"
        className="rounded-lg shadow-lg max-w-md"
      />

      <button
        onClick={() => navigate("/list")}
        className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
      >
        Back to List
      </button>
    </div>
  );
}