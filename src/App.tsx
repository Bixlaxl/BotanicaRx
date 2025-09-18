import { useState, useEffect } from "react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAtDetails, setIsAtDetails] = useState(false);

  // Close modal with Esc key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
        setIsSubmitted(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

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

  // Handle form submission manually to prevent redirect
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mqadrzlr", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      } else {
        alert("Oops! Something went wrong. Please try again.");
      }
    } catch (err) {
      alert("Error submitting form. Please try again.");
    }
  };

  return (
    <div className="font-sans text-gray-900">
      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen bg-cover bg-center relative flex flex-col justify-between"
        style={{ backgroundImage: "url('/background.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Top Bar */}
        <header className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-6 z-20">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            BotanicaRx <span className="text-emerald-500">.</span>
          </h1>
          <a
            href="mailto:you@example.com"
            className="bg-emerald-600 text-white hover:bg-black hover:text-white font-semibold py-2 px-6 rounded-lg shadow transition"
          >
            Contact
          </a>
        </header>

        {/* Hero Text */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="text-left text-white max-w-2xl px-8">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Redefining the Future of Crops
            </h2>
            <p className="text-lg md:text-xl mb-8">
              Something new is coming.
              <br />
              Something that will change how we think about crops, resilience,
              and growth.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-xl shadow transition text-lg"
            >
              Be part of the future
            </button>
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
            <h2 className="text-3xl font-bold mb-12">Something Is Growing...</h2>
            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">🌱 A New Kind of Resilience</h3>
                <p>Imagine crops that endure — even when conditions say they shouldn’t.</p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">✨ Beyond Innovation</h3>
                <p>This isn’t just another farming product. It’s a glimpse of what’s next.</p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-4">🌍 A Quiet Revolution</h3>
                <p>Built with nature in mind. Coming soon to transform the world’s fields.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-emerald-500">Botanicarx</span>. All rights
          reserved.
        </p>
      </footer>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center relative">
            <h2 className="text-2xl font-bold mb-4">Join the Future</h2>
            {!isSubmitted ? (
              <>
                <p className="text-gray-600 mb-6">
                  Sign up to be first in line when Botanicarx launches.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <button
                    type="submit"
                    className="bg-white text-black hover:bg-black hover:text-white font-semibold py-3 rounded-lg transition"
                  >
                    Notify Me
                  </button>
                </form>
              </>
            ) : (
              <p className="text-green-600 font-semibold">
                🎉 Thanks for signing up! We’ll be in touch.
              </p>
            )}
            <button
              onClick={() => {
                setIsModalOpen(false);
                setIsSubmitted(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
