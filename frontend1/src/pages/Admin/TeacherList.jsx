
import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminBottomBar from "../../components/AdminBottomBar";
import EditUserModal from "../../components/EditUserModal";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [editTeacher, setEditTeacher] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/users/teacher");
      setTeachers(res.data);
    } catch (err) {
      console.error("Failed to fetch teachers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const deleteTeacher = async (id) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      fetchTeachers();
    } catch (err) {
      alert("Failed to delete teacher");
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">
      {/* CONTENT */}
      <div className="flex-1 p-6 pb-24">
        <h2 className="text-xl font-bold mb-4">👩‍🏫 Teachers</h2>

        {loading && (
          <p className="text-gray-500">Loading teachers...</p>
        )}

        {!loading && teachers.length === 0 && (
          <p className="text-gray-500">No teachers found</p>
        )}

        {teachers.map((t) => (
          <div
            key={t.id || t._id}
            className="bg-white p-4 mb-3 rounded shadow flex justify-between items-center"
          >
            {/* TEACHER INFO */}
            <div>
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-gray-500">{t.email}</p>
              <p className="text-sm">ID: {t.uniqueId}</p>
            </div>

            {/* ICON ACTIONS */}
            <div className="flex gap-4 text-lg">
              <FaEdit
                className="text-yellow-600 cursor-pointer hover:scale-110"
                title="Edit"
                onClick={() => setEditTeacher(t)}
              />
              <FaTrash
                className="text-red-600 cursor-pointer hover:scale-110"
                title="Delete"
                onClick={() => deleteTeacher(t.id || t._id)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ✏️ EDIT MODAL */}
      {editTeacher && (
        <EditUserModal
          user={editTeacher}
          close={() => setEditTeacher(null)}
          refresh={fetchTeachers}
        />
      )}

      {/* ✅ BOTTOM BAR */}
      <AdminBottomBar active="teachers" />
    </div>
  );
}
