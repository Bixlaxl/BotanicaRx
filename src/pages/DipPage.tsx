import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function DipPage() {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const createdAt = new Date();
      const expiresAt = new Date(createdAt.getTime() + 60 * 60 * 1000);

      const { error } = await supabase.from("dip_visits").insert([
        {
          customer_name: customerName,
          phone,
          email,
          number_of_people: numberOfPeople,
          payment_method: paymentMethod,
          created_at: createdAt.toISOString(),
          expires_at: expiresAt.toISOString(),
        },
      ]);

      if (error) throw error;
      setSuccess("Dip entry added successfully!");
      setCustomerName("");
      setPhone("");
      setEmail("");
      setNumberOfPeople(1);
      setPaymentMethod("cash");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-emerald-600">
          Add Dip Visitor
        </h2>

        {success && (
          <p className="text-green-600 text-center mb-4 font-medium">{success}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <input
            type="number"
            placeholder="Number of People"
            value={numberOfPeople}
            min={1}
            onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
            required
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />

          {/* Payment Method */}
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
          </select>

          {/* Terms */}
          <label className="flex items-center space-x-2 text-sm">
            <input type="checkbox" required />
            <span>I confirm the visitor(s) will only have 1 hour access.</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg shadow transition disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Dip Visitor"}
          </button>
        </form>
      </div>
    </div>
  );
}
