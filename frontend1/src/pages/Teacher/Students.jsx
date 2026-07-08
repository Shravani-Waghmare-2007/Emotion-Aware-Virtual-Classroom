import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  Home,
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  // Menu,
  // Search,
  // Bell,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("ALL");

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Batch mapping (old + new data support)
  const batchMap = {
    First: "FY",
    Second: "SY",
    Third: "TY",
    FY: "FY",
    SY: "SY",
    TY: "TY",
  };

  /* ================= FETCH STUDENTS ================= */
  useEffect(() => {
    api
      .get("/teacher/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.error("Failed to load students:", err);
      });
  }, []);

  /* ================= FILTER LOGIC ================= */
  const filteredStudents =
    selectedBatch === "ALL"
      ? students
      : students.filter((s) => batchMap[s.batch] === selectedBatch);

  const bottomNav = [
    { icon: Home, label: "Home", route: "/teacher" },
    { icon: Users, label: "Students", route: "/teacher/students" },
    { icon: MessageSquare, label: "Chat", route: "/teacher/chat" },
    { icon: BarChart2, label: "Analytics", route: "/teacher/analytics" },
    { icon: Settings, label: "Settings", route: "/teacher/settings" },
  ];

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">
      {/* ================= TOP NAVBAR ================= */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-5 shadow-sm">
        <div className="max-w-7xl h=9 h-7 mx-auto relative flex items-center justify-between">
          {/* <div className="w-10 flex justify-start">
            <Menu />
          </div> */}

          <h1 className="absolute left-1/2 -translate-x-1/2 text-lg sm:text-2xl font-semibold">
            My Students
          </h1>

          {/* <div className="w-16 sm:w-20 flex justify-end gap-3">
            <Search />
            <Bell />
          </div> */}
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <div className="flex-1 p-4 sm:p-6 pb-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-5 gap-3">
            <h2 className="text-2xl font-bold text-gray-900">👨‍🎓 My Students</h2>

            {/* 🔽 Batch Filter */}
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="border px-4 py-2.5 rounded-xl text-base bg-white shadow-sm outline-none"
            >
              <option value="ALL">All</option>
              <option value="FY">FY</option>
              <option value="SY">SY</option>
              <option value="TY">TY</option>
            </select>
          </div>

          {filteredStudents.length === 0 && (
            <p className="text-gray-500 text-base">No students found</p>
          )}

          <div className="space-y-3">
            {filteredStudents.map((s) => (
              <div
                key={s.id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200"
              >
                <p className="font-semibold text-lg text-gray-900">{s.name}</p>
                <p className="text-base text-gray-500 mt-1">
                  {s.email || "—"}
                </p>
                <p className="text-base text-gray-700 mt-2">
                  Batch: {batchMap[s.batch] || s.batch}
                </p>
                <p className="text-sm text-green-600 mt-1 font-medium">
                  Status: {s.status || "Active"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
        <div className="max-w-7xl mx-auto flex justify-around py-2">
          {bottomNav.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.route;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.route)}
                className={`flex flex-col items-center text-[11px] sm:text-xs ${
                  active ? "text-indigo-600 font-medium" : "text-gray-500"
                }`}
              >
                <Icon size={20} />
                <span className="mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
