import { useState } from "react";
import api from "../../api/axios";
import TeacherBottomBar from "../../components/TeacherBottomBar";

export default function TeacherAddStudent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    uniqueId: "",
    batch: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.uniqueId || !form.batch) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "student",
        uniqueId: form.uniqueId,
        batch: form.batch,
      };

      await api.post("/teacher/add-student", payload);

      alert("Student added successfully ✅");

      setForm({
        name: "",
        email: "",
        password: "",
        role: "student",
        uniqueId: "",
        batch: "",
      });
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f7ff] pb-24">
      <div className="p-6 flex justify-center">
        <div>
          <h2 className="text-xl font-bold mb-4">➕ Add Student</h2>

          <form onSubmit={submit} className="bg-white p-6 rounded shadow w-96">
            {error && (
              <p className="text-red-500 text-sm mb-3">{error}</p>
            )}

            <input
              placeholder="Full Name"
              className="border p-2 w-full mb-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              placeholder="Email"
              className="border p-2 w-full mb-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              placeholder="Password"
              className="border p-2 w-full mb-2"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <input
              placeholder="Student ID"
              className="border p-2 w-full mb-2"
              value={form.uniqueId}
              onChange={(e) => setForm({ ...form, uniqueId: e.target.value })}
            />

            <select
              className="border p-2 w-full mb-4"
              value={form.batch}
              onChange={(e) => setForm({ ...form, batch: e.target.value })}
            >
              <option value="">Select Batch</option>
              <option value="FY">FY</option>
              <option value="SY">SY</option>
              <option value="TY">TY</option>
            </select>

            <button
              disabled={loading}
              className={`w-full bg-blue-600 text-white px-4 py-2 rounded ${
                loading ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Adding..." : "Add Student"}
            </button>
          </form>
        </div>
      </div>

      <TeacherBottomBar active="students" />
    </div>
  );
}