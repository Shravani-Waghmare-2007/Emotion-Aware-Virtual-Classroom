import { useEffect, useState } from "react";
import api from "../../api/axios";
import CreateNotice from "./CreateNotice";
import AdminBottomBar from "../../components/AdminBottomBar";

export default function NoticeBoard({ role }) {
  const [notices, setNotices] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchNotices = async () => {
    const res = await api.get(`/notices/${role}`);
    setNotices(res.data);
  };

  useEffect(() => {
    fetchNotices();
  }, [role]);

  // ✅ Date + Time formatter (backend now sends ISO string)
  const formatDateTime = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    // ✅ pb-24 is IMPORTANT for fixed bottom bar space
    <div className="min-h-screen bg-[#f3f7ff] pb-24">
      
      {/* CONTENT */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">📢 Notice Board</h2>

        {notices.length === 0 && (
          <p className="text-gray-500 text-sm">
            No notices available
          </p>
        )}

        {notices.map((n) => (
          <div
            key={n._id}
            className="bg-white p-4 mb-3 rounded shadow"
          >
            <h3 className="font-semibold text-gray-800">
              {n.title}
            </h3>

            <p className="text-gray-700 mt-1">
              {n.message}
            </p>

            <p className="text-xs text-gray-500 mt-2">
              {formatDateTime(n.createdAt)}
            </p>
          </div>
        ))}

        <button
          onClick={() => setOpen(true)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          ➕ Create Notice
        </button>
      </div>

      {open && (
        <CreateNotice
          close={() => setOpen(false)}
          refresh={fetchNotices}
        />
      )}

      {/* ✅ BOTTOM BAR (ALWAYS VISIBLE) */}
      <AdminBottomBar active="home" />
    </div>
  );
}
