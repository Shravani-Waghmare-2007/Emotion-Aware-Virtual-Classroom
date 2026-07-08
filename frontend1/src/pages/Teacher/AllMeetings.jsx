import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { useMeetings } from "../../context/MeetingContext";

export default function AllMeetings() {
  const navigate = useNavigate();
  const location = useLocation();

  const { meetings, fetchMeetings } = useMeetings();

  const [user, setUser] = useState(null);
  const [allMeetings, setAllMeetings] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // ⏱ live time update
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 👤 user load
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    fetchMeetings();
  }, [fetchMeetings]);

  // 🎯 filter only teacher meetings (ALL history)
  useEffect(() => {
    if (!user) return;

    const USER_ID = user._id;

    const teacherOnly = meetings.filter(
      (m) =>
        m.createdBy === "teacher" &&
        m.teacherId === USER_ID
    );

    setAllMeetings(teacherOnly);
  }, [meetings, user]);

  // 🔘 logic
  const canStartClass = (date, time) => {
    const start = new Date(`${date}T${time}`);
    return currentTime >= start;
  };

  const isClassEnded = (date, endTime) => {
    const end = new Date(`${date}T${endTime}`);
    return currentTime > end;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (time) => {
    const [h, m] = time.split(":");
    const d = new Date();
    d.setHours(h);
    d.setMinutes(m);
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const bottomNav = [
    { icon: Home, label: "Home", route: "/teacher" },
    { icon: Users, label: "Students", route: "/teacher/students" },
    { icon: MessageSquare, label: "Chat", route: "/teacher/chat" },
    { icon: BarChart2, label: "Analytics", route: "/teacher/analytics" },
    { icon: Settings, label: "Settings", route: "/teacher/settings" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* 🔵 HEADER */}
      <header className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-4 py-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft />
          </button>
          <h1 className="text-lg font-semibold">All Classes</h1>
        </div>
      </header>

      {/* 📄 MAIN */}
      <main className="flex-1 px-3 py-4 pb-28">
        <div className="space-y-4">

          {allMeetings.length === 0 ? (
            <p className="text-center text-gray-400">
              No meetings found
            </p>
          ) : (
            allMeetings.map((m) => (
              <div
                key={m.meetingId}
                className="bg-blue-500 text-white rounded-2xl p-4 shadow-sm"
              >
                <h2 className="text-lg font-semibold">
                  {m.subject}
                </h2>

                <p className="text-sm opacity-90">
                  {m.topic}
                </p>

                <p className="text-sm mt-3 leading-6">
                  📅 {formatDate(m.date)}
                  <br />
                  ⏰ {formatTime(m.time)}
                  {m.endTime && ` - ${formatTime(m.endTime)}`}
                  <br />
                  👤 Teacher
                </p>

                <button
                  disabled={
                    !canStartClass(m.date, m.time) ||
                    isClassEnded(m.date, m.endTime)
                  }
                  onClick={() =>
                    navigate(`/teacher/meeting/${m.meetingId}`, {
                      state: { meeting: m },
                    })
                  }
                  className={`w-full py-3 rounded-lg font-medium mt-4 ${
                    isClassEnded(m.date, m.endTime)
                      ? "bg-red-400 cursor-not-allowed"
                      : !canStartClass(m.date, m.time)
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-white text-blue-600"
                  }`}
                >
                  {isClassEnded(m.date, m.endTime)
                    ? "Class Ended"
                    : !canStartClass(m.date, m.time)
                    ? "Class Not Started"
                    : "Start Class"}
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      {/* 🔻 BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex justify-around py-2">
          {bottomNav.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.route;

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`flex flex-col items-center text-xs ${
                  active ? "text-indigo-600" : "text-gray-500"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}