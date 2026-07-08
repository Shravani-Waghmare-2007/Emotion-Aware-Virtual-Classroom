

import {
  X,
  Copy,
  Home,
  Users,
  BarChart2,
  Settings,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ShareMeetingLinkPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔁 Dynamic data (later backend/API madhun yetil)
  const meetingData = {
    title: "Operating System",
    topic: "Fragmentation",
    standard: "TY",
    duration: "45m",
    link: "https://smartclass.app/join/CLASS123",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Share Meeting Link</span>
        </div>
        <X
          className="cursor-pointer"
          onClick={() => navigate(-1)}
        />
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 max-w-md mx-auto w-full">
        {/* Info Card */}
        <div className="bg-indigo-50 rounded-xl p-4 text-sm space-y-1">
          <p>
            <b>Meeting Title:</b> {meetingData.title}
          </p>
          <p>
            <b>Topic:</b> {meetingData.topic}
          </p>
          <p>
            <b>Standard:</b> {meetingData.standard}
          </p>
          <p>
            <b>Duration:</b> {meetingData.duration}
          </p>
        </div>

        {/* Meeting Link */}
        <div className="bg-white rounded-xl p-3 flex items-center justify-between shadow">
          <span className="text-xs break-all">
            {meetingData.link}
          </span>
          <Copy
            size={18}
            className="cursor-pointer text-indigo-600"
            onClick={() =>
              navigator.clipboard.writeText(meetingData.link)
            }
          />
        </div>

        {/* Share Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-green-500 text-white py-2 rounded-lg">
            WhatsApp
          </button>
          <button className="bg-blue-500 text-white py-2 rounded-lg">
            Email
          </button>
          <button className="bg-purple-500 text-white py-2 rounded-lg">
            SMS
          </button>
          <button className="bg-sky-500 text-white py-2 rounded-lg">
            LinkedIn
          </button>
        </div>

        <button
          onClick={() => navigate("/teacher")}
          className="w-full bg-indigo-600 text-white py-2 rounded-xl"
        >
          Done
        </button>
      </div>

      {/* ✅ Bottom Navigation (Moveable) */}
      <nav className="bg-white border-t flex justify-around py-2">
        <button
          onClick={() => navigate("/teacher")}
          className={`flex flex-col items-center text-xs ${
            location.pathname === "/teacher"
              ? "text-indigo-600"
              : "text-gray-500"
          }`}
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
    </div>
  );
}



