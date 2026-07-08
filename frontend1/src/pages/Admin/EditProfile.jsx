import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const [form, setForm] = useState({ name: "", email: "" });
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/profile/me").then(res => {
      setForm({
        name: res.data.name,
        email: res.data.email
      });
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.put("/profile/update", form);
    alert("Profile updated ✅");
    navigate("/admin/settings");
  };

  return (
    <div className="p-6 bg-[#f3f7ff] min-h-screen">
      <h2 className="text-xl font-bold mb-4">✏️ Edit Profile</h2>

      <form onSubmit={submit} className="bg-white p-4 rounded shadow w-96">
        <input
          className="border p-2 w-full mb-3"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
}
