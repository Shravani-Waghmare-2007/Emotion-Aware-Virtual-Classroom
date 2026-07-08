import { useState } from "react";
import api from "../../api/axios";

export default function CreateNotice({ close, refresh }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [role, setRole] = useState("student");


  const submit = async (e) => {
  e.preventDefault();

  const user = JSON.parse(localStorage.getItem("user"));

  await api.post("/notices/create", {
    title,
    message,
    role,
    createdBy: user?.role || "admin",
  });

  refresh();
  close();
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded w-96">
        <h3 className="font-bold mb-3">Create Notice</h3>

        <input
          className="border w-full p-2 mb-2"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border w-full p-2 mb-2"
          placeholder="Message"
          onChange={(e) => setMessage(e.target.value)}
        />

        <select
          className="border w-full p-2 mb-4"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>

        <div className="flex justify-between">
          <button type="button" onClick={close} className="text-red-500">
            Cancel
          </button>
          <button className="bg-blue-600 text-white px-4 py-1 rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
