import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Settings,
  User,
  Bell,
  BookOpen,
  LogOut,
  ChevronRight,
} from "lucide-react";

import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentSettings() {

  const navigate = useNavigate();

  const student =
    JSON.parse(localStorage.getItem("user")) || {
      name: "Student",
      email: "",
    };

  const [notifications, setNotifications] =
    useState(true);

  const [studyAlerts, setStudyAlerts] =
    useState(true);

  const [classReminder, setClassReminder] =
    useState(true);

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <div className="min-h-screen bg-slate-100 pb-24">

      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow">

        <div className="flex items-center justify-center relative px-5 py-5">

          <button
            onClick={() => navigate(-1)}
            className="absolute left-5"
          >
            <ArrowLeft size={28} />
          </button>

          <h1 className="text-3xl font-semibold">
            Student Settings
          </h1>

        </div>

      </header>

      {/* Title */}

      <div className="px-5 mt-6">

        <h2 className="text-3xl font-bold flex items-center gap-3">

          <Settings
            className="text-indigo-600"
            size={30}
          />

          Student Settings

        </h2>

      </div>

      {/* Account Card */}

      <div className="mx-5 mt-5 bg-white rounded-2xl shadow p-6">

        <div className="flex items-center gap-5">

          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">

            <User
              className="text-indigo-600"
              size={30}
            />

          </div>

          <div>

            <h3 className="text-2xl font-semibold">

              {student.name}

            </h3>

            <p className="text-gray-500">

              {student.email || "Logged-in Student"}

            </p>

          </div>

        </div>

        <button
          className="mt-6 border border-indigo-500 text-indigo-600 hover:bg-indigo-600 hover:text-white transition px-6 py-3 rounded-xl flex items-center gap-2"
        >

          Edit Profile

          <ChevronRight size={18} />

        </button>

      </div>

            {/* Preferences */}

      <div className="mx-5 mt-6 bg-white rounded-2xl shadow p-6">

        <h2 className="text-2xl font-semibold mb-6">
          Preferences
        </h2>

        {/* Notifications */}

        <div className="flex items-center justify-between py-4 border-b">

          <div className="flex items-center gap-3">

            <Bell className="text-indigo-600" />

            <span className="text-lg">
              Notifications
            </span>

          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={() =>
              setNotifications(!notifications)
            }
            className="w-5 h-5 accent-indigo-600"
          />

        </div>

        {/* Study Material */}

        <div className="flex items-center justify-between py-4 border-b">

          <div className="flex items-center gap-3">

            <BookOpen className="text-indigo-600" />

            <span className="text-lg">
              Study Material Alerts
            </span>

          </div>

          <input
            type="checkbox"
            checked={studyAlerts}
            onChange={() =>
              setStudyAlerts(!studyAlerts)
            }
            className="w-5 h-5 accent-indigo-600"
          />

        </div>

        {/* Class Reminder */}

        <div className="flex items-center justify-between py-4">

          <div className="flex items-center gap-3">

            <Bell className="text-indigo-600" />

            <span className="text-lg">
              Class Reminders
            </span>

          </div>

          <input
            type="checkbox"
            checked={classReminder}
            onChange={() =>
              setClassReminder(!classReminder)
            }
            className="w-5 h-5 accent-indigo-600"
          />

        </div>

      </div>

      {/* Logout */}

      <div className="mx-5 mt-8">

        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 transition text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3"
        >

          <LogOut size={22} />

          Sign Out

        </button>

      </div>

      {/* Bottom Navigation */}

      <StudentBottomBar />

    </div>

  );

}