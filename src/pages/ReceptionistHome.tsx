import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiHome, FiUserPlus, FiUsers, FiBook } from "react-icons/fi";
import { FaSwimmer } from "react-icons/fa";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { supabase } from "../supabaseClient";
import { signOut } from "../utils/auth";

export default function ReceptionistHome() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "dip" | "member" | "class">("all");
  const [dipVisitors, setDipVisitors] = useState<any[]>([]);
  const navigate = useNavigate();

  // Close modal with Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowConfirm(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Fetch realtime dip visitors
  useEffect(() => {
    const fetchVisitors = async () => {
      const { data } = await supabase
        .from("dip_visits")
        .select("*")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false });
      if (data) setDipVisitors(data);
    };

    fetchVisitors();

    const channel = supabase
      .channel("realtime_dip_visits")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "dip_visits" },
        () => {
          fetchVisitors();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const totalPayments = 100; // placeholder
  const paymentData = [
    { name: "Cash", value: 60 },
    { name: "UPI", value: 40 },
  ];
  const COLORS = ["#000000", "#10B981"];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Side Rail */}
      <aside className="w-20 bg-black text-white flex flex-col items-center py-6 space-y-8 shadow-lg justify-center">
        <button onClick={() => navigate("/receptionist")} className="hover:text-emerald-400 transition" title="Home">
          <FiHome size={28} />
        </button>
        <button onClick={() => navigate("/dip")} className="hover:text-emerald-400 transition" title="Dip Visits">
          <FaSwimmer size={28} />
        </button>
        <button onClick={() => navigate("/coming-soon")} className="hover:text-emerald-400 transition" title="Add User">
          <FiUserPlus size={28} />
        </button>
        <button onClick={() => navigate("/coming-soon")} className="hover:text-emerald-400 transition" title="Members">
          <FiUsers size={28} />
        </button>
        <button onClick={() => navigate("/coming-soon")} className="hover:text-emerald-400 transition" title="Classes">
          <FiBook size={28} />
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Top Bar with Greeting + Sign Out */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-lg font-semibold">Hey Receptionist 👋</h2>
          <button
            onClick={() => setShowConfirm(true)}
            className="px-4 py-2 bg-black text-white rounded-lg shadow hover:bg-white hover:text-black transition"
          >
            Sign Out
          </button>
        </div>

        {/* Top Cards */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Total Money Today</h3>
            <p className="text-2xl font-bold text-emerald-600">₹12,500</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Visitors Today</h3>
            <p className="text-2xl font-bold text-emerald-600">58</p>
          </div>
        </div>

        {/* Pool Occupancy + Last Entry */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Live Pool Occupancy</h3>
            <p className="text-4xl font-bold text-blue-600">
              {dipVisitors.reduce((sum, v) => sum + v.number_of_people, 0)}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Last Entry</h3>
            {dipVisitors.length > 0 ? (
              <>
                <p className="text-md">{dipVisitors[0].customer_name} – Dip Visitor</p>
                <p className="text-sm text-gray-500">
                  {new Date(dipVisitors[0].created_at).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </>
            ) : (
              <p className="text-gray-500">No recent entries</p>
            )}
          </div>
        </div>

        {/* Detailed Pool Occupancy with Tabs + Chart */}
        <section className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            {/* Tabs */}
            <div className="flex justify-center space-x-6 pb-4 mb-6">
              {["all", "dip", "member", "class"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    activeTab === tab
                      ? "bg-black text-white shadow"
                      : "bg-gray-100 text-gray-600 hover:bg-black hover:text-white"
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="text-center">
              {activeTab === "all" && (
                <ul className="space-y-3">
                  {dipVisitors.map((v) => (
                    <li
                      key={v.id}
                      className="p-3 bg-gray-50 rounded-lg shadow-sm flex justify-between"
                    >
                      <span>{v.customer_name} – Dip Visitor</span>
                      <span className="text-sm text-gray-500">
                        {new Date(v.created_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === "dip" && (
                <ul className="space-y-3">
                  {dipVisitors.map((v) => (
                    <li
                      key={v.id}
                      className="p-3 bg-gray-50 rounded-lg shadow-sm flex justify-between"
                    >
                      <span>{v.customer_name}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(v.created_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === "member" && <p>Coming Soon...</p>}
              {activeTab === "class" && <p>Coming Soon...</p>}
            </div>
          </div>

          {/* Payment Chart */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Payment Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={(entry: any) => {
                    const pct =
                      totalPayments > 0
                        ? Math.round((entry.value / totalPayments) * 100)
                        : 0;
                    return `${entry.name} ${pct}%`;
                  }}
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>

      {/* Sign Out Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 text-center relative">
            <h2 className="text-xl font-semibold mb-4">Confirm Sign Out</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to log out?</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={signOut}
                className="px-4 py-2 rounded-lg bg-black text-white hover:bg-white hover:text-black transition"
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
