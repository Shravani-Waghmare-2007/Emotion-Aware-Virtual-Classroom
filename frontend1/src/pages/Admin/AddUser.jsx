
import { useState } from "react";
import api from "../../api/axios";
import AdminBottomBar from "../../components/AdminBottomBar";

export default function AddUser() {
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

    // ✅ Frontend validation
    if (!form.name || !form.email || !form.password || !form.uniqueId) {
      setError("All fields are required");
      return;
    }

    if (form.role === "student" && !form.batch) {
      setError("Please select batch for student");
      return;
    }

    try {
      setLoading(true);

      // 👉 Send only required data
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        uniqueId: form.uniqueId,
      };

      if (form.role === "student") {
        payload.batch = form.batch;
      }

      await api.post("/admin/add-user", payload);

      alert("User added successfully ✅");

      // 🔁 reset form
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
      {/* CONTENT */}
      <div className="p-6 flex justify-center">
        <div>
          <h2 className="text-xl font-bold mb-4">➕ Add User</h2>

          <form
            onSubmit={submit}
            className="bg-white p-6 rounded shadow w-96"
          >
            {/* ❌ Error Message */}
            {error && (
              <p className="text-red-500 text-sm mb-3">{error}</p>
            )}

            <input
              placeholder="Full Name"
              className="border p-2 w-full mb-2"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Email"
              className="border p-2 w-full mb-2"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              placeholder="Password"
              className="border p-2 w-full mb-2"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {/* 🔑 Unique ID */}
            <input
              placeholder={
                form.role === "student"
                  ? "Student ID"
                  : "Teacher ID"
              }
              className="border p-2 w-full mb-2"
              value={form.uniqueId}
              onChange={(e) =>
                setForm({ ...form, uniqueId: e.target.value })
              }
            />

            {/* 🎭 Role */}
            <select
              className="border p-2 w-full mb-2"
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value,
                  batch: "", // reset batch on role change
                })
              }
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            {/* 🎓 Batch – only for students */}
            {form.role === "student" && (
              <select
                className="border p-2 w-full mb-4"
                value={form.batch}
                onChange={(e) =>
                  setForm({ ...form, batch: e.target.value })
                }
              >
                <option value="">Select Batch</option>
                <option value="FY">FY</option>
                <option value="SY">SY</option>
                <option value="TY">TY</option>
              </select>
            )}

            <button
              disabled={loading}
              className={`w-full bg-blue-600 text-white px-4 py-2 rounded
                ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              {loading ? "Adding..." : "Add User"}
            </button>
          </form>
        </div>
      </div>

      {/* ✅ BOTTOM BAR */}
      <AdminBottomBar active="add-user" />
    </div>
  );
}
