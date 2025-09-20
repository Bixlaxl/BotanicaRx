// src/pages/ManagerDashboard.tsx
import { useState, useEffect } from "react";
import { signOut } from "../utils/auth";

export default function ManagerDashboard() {
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowConfirm(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Top Bar */}
      <header className="flex justify-between items-center p-4 bg-white shadow">
        <h1 className="text-xl font-bold text-gray-800">Manager Dashboard</h1>
        <button
          onClick={() => setShowConfirm(true)}
          className="px-4 py-2 rounded-full border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition"
        >
          Sign Out
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <p className="text-gray-600">Manager features will be built here...</p>
      </main>

      {/* Sign Out Confirmation */}
      {showConfirm && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold mb-4">Confirm Sign Out</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to sign out?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-full border border-gray-400 text-gray-600 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={signOut}
                className="px-4 py-2 rounded-full bg-black text-white hover:bg-white hover:text-black border border-black transition"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
