// src/pages/LandingPage.tsx
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [isAtDetails, setIsAtDetails] = useState(false);

  // Sync arrow with scroll position
  useEffect(() => {
    const handleScroll = () => {
      const details = document.getElementById("details");
      if (details) {
        const rect = details.getBoundingClientRect();
        const inView = rect.top <= window.innerHeight / 2;
        setIsAtDetails(inView);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="font-sans text-gray-900">
      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen bg-cover bg-center relative flex flex-col justify-between"
        style={{ backgroundImage: "url('/pool-bgow in the receptionist home page.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Top Bar */}
        <header className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-6 z-20">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Viswas Pool <span className="text-emerald-500">.</span>
          </h1>
          <div className="flex gap-4">
            <a
              href="mailto:info@example.com"
              className="bg-emerald-600 text-white hover:bg-black hover:text-white font-semibold py-2 px-6 rounded-lg shadow transition"
            >
              Contact
            </a>
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-black hover:bg-black hover:text-white font-semibold py-2 px-6 rounded-lg shadow transition"
            >
              Staff Login
            </button>
          </div>
        </header>

        {/* Hero Text */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="text-left text-white max-w-2xl px-8">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Dive Into Wellness
            </h2>
            <p className="text-lg md:text-xl mb-8">
              Memberships, Classes, and Dip Visits — all managed seamlessly.
            </p>
          </div>
        </div>

        {/* Scroll Arrow */}
        <div className="relative z-10 flex justify-center pb-6">
          <button
            onClick={() => {
              const target = document.getElementById(isAtDetails ? "hero" : "details");
              target?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            aria-label="Scroll toggle"
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow-lg transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-6 h-6 transform transition-transform duration-500 ${
                isAtDetails ? "rotate-180" : "rotate-0"
              }`}
            >
              <path
                fillRule="evenodd"
                d="M12 3.75a.75.75 0 01.75.75v12.19l4.72-4.72a.75.75 0 111.06 1.06l-6 6a.75.75 0 01-1.06 0l-6-6a.75.75 0 111.06-1.06l4.72 4.72V4.5a.75.75 0 01.75-.75z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Teasing Details */}
      <main id="details">
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">
              Why Choose <span className="text-emerald-600">Viswas Pool?</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">🏊‍♂️ World-Class Facility</h3>
                <p>
                  Enjoy a clean, modern pool designed for members, classes, and casual dips.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">📅 Flexible Plans</h3>
                <p>
                  Choose from monthly memberships, class enrollments, or quick dip visits.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">📱 Easy Management</h3>
                <p>
                  Our system makes it simple for staff to manage members and for you to track usage.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-emerald-500">Viswas Pool</span>. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
