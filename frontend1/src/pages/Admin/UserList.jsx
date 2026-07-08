import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function UserList() {
  const [role, setRole] = useState("teacher");
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await api.get(`/admin/users/${role}`);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, [role]);

  return (
    <div className="p-6 bg-[#f3f7ff] min-h-screen">
      <h2 className="text-xl font-bold mb-4">👥 Users</h2>

      <div className="flex gap-4 mb-4">
        <button
          className={`px-4 py-2 rounded ${
            role === "teacher" ? "bg-blue-600 text-white" : "bg-white"
          }`}
          onClick={() => setRole("teacher")}
        >
          Teachers
        </button>

        <button
          className={`px-4 py-2 rounded ${
            role === "student" ? "bg-blue-600 text-white" : "bg-white"
          }`}
          onClick={() => setRole("student")}
        >
          Students
        </button>
      </div>

      {users.map((u) => (
        <div key={u._id} className="bg-white p-4 mb-2 rounded shadow">
          <p className="font-semibold">{u.name}</p>
          <p className="text-sm text-gray-500">{u.email}</p>
        </div>
      ))}
    </div>
  );
}
