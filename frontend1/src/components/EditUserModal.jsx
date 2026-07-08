import { useState } from "react";
import api from "../api/axios";

export default function EditUserModal({ user, close, refresh }) {
  const [form, setForm] = useState(user);

  const updateUser = async () => {
    await api.put(`/admin/users/${user.id}`, form);
    refresh();
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96">
        <h3 className="font-bold mb-3">Edit User</h3>

        <input
          className="border p-2 w-full mb-2"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          className="border p-2 w-full mb-2"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="border p-2 w-full mb-2"
          value={form.uniqueId}
          onChange={(e) =>
            setForm({ ...form, uniqueId: e.target.value })
          }
        />

        {form.role === "student" && (
          <select
            className="border p-2 w-full mb-3"
            value={form.batch}
            onChange={(e) =>
              setForm({ ...form, batch: e.target.value })
            }
          >
            <option value="First">First</option>
            <option value="Second">Second</option>
            <option value="Third">Third</option>
          </select>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={close}
            className="px-4 py-1 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={updateUser}
            className="px-4 py-1 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
