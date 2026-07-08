import { Home, Users, MessageSquare, BarChart2, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TeacherBottomBar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-t flex justify-around py-2 sm:hidden fixed bottom-0 left-0 w-full">

      <button
        onClick={() => navigate("/teacher")}
        className="flex flex-col items-center text-xs text-gray-500"
      >
        <Home size={20} />
        Home
      </button>

      <button
        onClick={() => navigate("/teacher/students")}
        className="flex flex-col items-center text-xs text-gray-500"
      >
        <Users size={20} />
        Students
      </button>

      <button
        onClick={() => navigate("/teacher/chat")}
        className="flex flex-col items-center text-xs text-gray-500"
      >
        <MessageSquare size={20} />
        Chat
      </button>

      <button
        onClick={() => navigate("/teacher/analytics")}
        className="flex flex-col items-center text-xs text-gray-500"
      >
        <BarChart2 size={20} />
        Analytics
      </button>

      <button
        onClick={() => navigate("/teacher/settings")}
        className="flex flex-col items-center text-xs text-gray-500"
      >
        <Settings size={20} />
        Settings
      </button>

    </nav>
  );
}