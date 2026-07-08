import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  MessageSquare,
  BarChart2,
  Settings as SettingsIcon,
} from "lucide-react";

export default function TeacherSettings() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const bottomNav = [
    { icon: Home, label: "Home", route: "/teacher" },
    { icon: Users, label: "Students", route: "/teacher/students" },
    { icon: MessageSquare, label: "Chat", route: "/teacher/chat" },
    { icon: BarChart2, label: "Analytics", route: "/teacher/analytics" },
    { icon: SettingsIcon, label: "Settings", route: "/teacher/settings" },
  ];

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">
      {/* ================= TOP NAVBAR ================= */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-5 shadow-sm">
        <div className="max-w-7xl h-7 mx-auto relative flex items-center justify-between">
          {/* <div className="w-10 flex justify-start">
            <Menu />
          </div> */}

          <h1 className="absolute left-1/2 -translate-x-1/2 text-lg sm:text-2xl font-semibold">
            Teacher Settings
          </h1>

          {/* <div className="w-16 sm:w-20 flex justify-end gap-3">
            <Search />
            <Bell />
          </div> */}
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <div className="flex-1 p-6 pb-28">
        <h2 className="text-xl font-bold mb-4">
          ⚙️ Teacher Settings
        </h2>

        {/* Profile Card */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold">Teacher Account</h3>
          <p className="text-sm text-gray-500">
            Logged-in Teacher
          </p>

          <button
            onClick={() => navigate("/teacher/edit-profile")}
            className="mt-3 border px-4 py-1 rounded"
          >
            Edit Profile
          </button>
        </div>

        {/* Preferences */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold mb-2">
            Class Preferences
          </h3>

          <Toggle label="Enable Emotion Tracking" />
          <Toggle label="Camera Enforcement" />
          <Toggle label="Student Focus Alerts" />
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-3 rounded font-semibold"
        >
          Sign Out
        </button>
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
                  active
                    ? "text-indigo-600 font-medium"
                    : "text-gray-500"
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

/* ================= SMALL COMPONENTS ================= */

const Toggle = ({ label }) => (
  <div className="flex justify-between items-center py-2">
    <span className="text-sm">{label}</span>
    <input type="checkbox" defaultChecked />
  </div>
);