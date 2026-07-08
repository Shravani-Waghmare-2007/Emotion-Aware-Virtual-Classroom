
import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminBottomBar from "../../components/AdminBottomBar";
import EditUserModal from "../../components/EditUserModal";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState("ALL"); // ✅ NEW

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/users/student");
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      fetchStudents();
    } catch (err) {
      alert("Failed to delete student");
    }
  };

  // ✅ FILTER LOGIC
  const filteredStudents =
    selectedBatch === "ALL"
      ? students
      : students.filter((s) => s.batch === selectedBatch);

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">
      {/* CONTENT */}
      <div className="flex-1 p-6 pb-24">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">🎓 Students</h2>

          {/* 🔽 BATCH FILTER */}
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="border px-3 py-2 rounded-md text-sm"
          >
            <option value="ALL">All</option>
            <option value="FY">FY</option>
            <option value="SY">SY</option>
            <option value="TY">TY</option>
          </select>
        </div>

        {loading && <p className="text-gray-500">Loading students...</p>}

        {!loading && filteredStudents.length === 0 && (
          <p className="text-gray-500">No students found</p>
        )}

        {filteredStudents.map((s) => (
          <div
            key={s.id || s._id}
            className="bg-white p-4 mb-3 rounded shadow flex justify-between items-center"
          >
            {/* STUDENT INFO */}
            <div>
              <p className="font-semibold">{s.name}</p>
              <p className="text-sm text-gray-500">{s.email}</p>
              <p className="text-sm">ID: {s.uniqueId}</p>
              <p className="text-sm">Batch: {s.batch}</p>
            </div>

            {/* ICON ACTIONS */}
            <div className="flex gap-4 text-lg">
              <FaEdit
                className="text-yellow-600 cursor-pointer hover:scale-110"
                title="Edit"
                onClick={() => setEditStudent(s)}
              />
              <FaTrash
                className="text-red-600 cursor-pointer hover:scale-110"
                title="Delete"
                onClick={() => deleteStudent(s.id || s._id)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ✏️ EDIT MODAL */}
      {editStudent && (
        <EditUserModal
          user={editStudent}
          close={() => setEditStudent(null)}
          refresh={fetchStudents}
        />
      )}

      {/* ✅ BOTTOM BAR */}
      <AdminBottomBar active="students" />
    </div>
  );
}
