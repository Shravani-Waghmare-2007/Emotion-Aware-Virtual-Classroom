import {
  Home,
  BookOpen,
  Bell,
  BarChart2,
  Settings,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function StudentBottomBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const bottomNav = [
    { icon: Home, label: "Home", route: "/student" },
    { icon: BookOpen, label: "Classes", route: "/student/classes" },
    { icon: Bell, label: "Materials", route: "/student/materials" },
    { icon: BarChart2, label: "Analytics", route: "/student/history" },
    // { icon: BarChart2, label: "Analytics", route: "/student/analytics" },
    { icon: Settings, label: "Settings", route: "/student/settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
      <div className="flex justify-around py-2">
        {bottomNav.map((item) => {
          const Icon = item.icon;
          const active =
  item.route === "/student/history"
    ? location.pathname.startsWith("/student/history") ||
      location.pathname.startsWith("/student/analytics")
    : location.pathname === item.route; 
          //const active = location.pathname === item.route;

          return (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className={`flex flex-col items-center text-xs ${
                active
                  ? "text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              <Icon size={22} />
              <span className="mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}