// src/pages/ComingSoon.tsx
import { useNavigate } from "react-router-dom";

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">🚧 Coming Soon 🚧</h1>
        <p className="text-lg text-gray-600 mb-8">
          This feature is under development. Stay tuned!
        </p>
        <button
          onClick={() => navigate("/receptionist")}
          className="px-6 py-3 bg-black text-white rounded-lg shadow hover:bg-white hover:text-black transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
