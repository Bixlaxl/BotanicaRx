// src/pages/AddCustomer.tsx
import { useState } from "react";
import { supabase } from "../supabaseClient";

interface AddCustomerProps {
  onBack: () => void;
}

export default function AddCustomer({ onBack }: AddCustomerProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isChild, setIsChild] = useState(false);
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [type, setType] = useState<"member" | "class">("member");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const { error } = await supabase.from("customers").insert([
        {
          full_name: fullName,
          phone,
          email: email || null,
          is_child: isChild,
          guardian_name: isChild ? guardianName : null,
          guardian_phone: isChild ? guardianPhone : null,
          customer_type: type,
        },
      ]);
      if (error) throw error;

      setMsg("✅ Customer added successfully!");
      setFullName("");
      setPhone("");
      setEmail("");
      setIsChild(false);
      setGuardianName("");
      setGuardianPhone("");
    } catch (err: any) {
      setMsg(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-8 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6">Add Customer</h2>
      {msg && <p className="mb-4 text-center">{msg}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-2"
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-2"
        />
        <input
          type="email"
          placeholder="Email (optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="w-full border rounded-lg px-4 py-2"
        >
          <option value="member">Member</option>
          <option value="class">Class</option>
        </select>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isChild}
            onChange={(e) => setIsChild(e.target.checked)}
          />
          <span>Is Child?</span>
        </label>

        {isChild && (
          <>
            <input
              type="text"
              placeholder="Guardian Name"
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
            <input
              type="text"
              placeholder="Guardian Phone"
              value={guardianPhone}
              onChange={(e) => setGuardianPhone(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {loading ? "Adding..." : "Add Customer"}
          </button>
        </div>
      </form>
    </div>
  );
}
