
import { useEffect, useState } from "react";
import {
  Home,
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  Calendar,
  Bell,
  Pencil,
  Trash2,
  UserPlus,
  Video,
  BookOpen,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMeetings } from "../../context/MeetingContext";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [emotions, setEmotions] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  const { meetings, deleteMeeting, fetchMeetings } = useMeetings();

  const [teacherMeetings, setTeacherMeetings] = useState([]);
  const [todaysMeetings, setTodaysMeetings] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isWithin24Hours = (date, time) => {
    if (!date || !time) return false;

    const meetingTime = new Date(`${date}T${time}`);
    const now = new Date();

    const diffHours =
      (meetingTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    return diffHours <= 24;
  };

  const canStartClass = (date, time) => {
    if (!date || !time) return false;
    const startDateTime = new Date(`${date}T${time}`);
    return currentTime >= startDateTime;
  };

  const isClassEnded = (date, endTime) => {
    if (!date || !endTime) return false;
    const endDateTime = new Date(`${date}T${endTime}`);
    return currentTime > endDateTime;
  };

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    const d = new Date();
    d.setHours(hour);
    d.setMinutes(minute);

    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setEmotions([
      { label: "Engaged", emoji: "😄", count: 1, percent: 13 },
      { label: "Happy", emoji: "😊", count: 1, percent: 13 },
    ]);

    fetchMeetings();
  }, [fetchMeetings]);

  useEffect(() => {
    if (!user) return;

    const USER_ID = user._id;

    const teacher = meetings.filter(
      (m) =>
        m.createdBy === "teacher" &&
        m.teacherId === USER_ID &&
        isWithin24Hours(m.date, m.time)
    );

    const admin = meetings.filter(
      (m) =>
        m.createdBy === "admin" &&
        isWithin24Hours(m.date, m.time) &&
        (m.teacherId === "ALL" || m.teacherId === USER_ID)
    );

    const combined = [...teacher, ...admin];

    setTeacherMeetings(combined);
    setTodaysMeetings(combined);
  }, [meetings, user]);

  const handleDelete = async (meetingId) => {
    if (!window.confirm("Are you sure you want to delete this class?")) return;
    await deleteMeeting(meetingId);
    await fetchMeetings();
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
      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 sm:px-4 py-5 shadow-sm">
        <div className="relative flex items-left justify-left max-w-7xl mx-auto">
          <h1 className="text-lg sm:text-2xl font-semibold text-center">
            Welcome,Prof {user?.name || "Teacher"}
          </h1>
        </div>
      </header>

      <main className="flex-1 px-2 sm:px-3 lg:px-4 py-3 pb-28">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                <BookOpen className="text-indigo-600" size={28} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-black">
                  {user?.name || "Teacher User"}
                </h2>
                <p className="text-gray-500 text-sm sm:text-base">
                  Teacher Dashboard Panel
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-black">
                Your Classes (Last 24h)
              </h2>
              <span className="text-sm text-gray-500">
                {teacherMeetings.length} class(es)
              </span>
            </div>

             {/* 🔥 NEW BUTTON ADDED HERE */}
  <div className="mb-4 flex justify-end">
    <button
      onClick={() => navigate("/teacher/all-meetings")}
      className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
    >
      View All Meetings
    </button>
  </div>

            {teacherMeetings.length === 0 ? (
              <p className="text-sm text-gray-400">No active classes found</p>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                {teacherMeetings.map((m) => (
                  <div
                    key={m.meetingId}
                    className="min-w-[280px] sm:min-w-[320px] lg:min-w-[360px] bg-blue-500 text-white rounded-2xl p-4 relative shadow-sm flex-shrink-0 snap-start"
                  >
                    <div className="absolute top-2 right-2 flex gap-2 z-10">
                      <button
                        type="button"
                        onClick={() =>
                          navigate("/teacher/create-class", {
                            state: { isEdit: true, meeting: m },
                          })
                        }
                        className="bg-white/20 p-1 rounded"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(m.meetingId)}
                        className="bg-white/20 p-1 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold pr-14 break-words">
                      {m.subject}
                    </h3>

                    <p className="text-sm opacity-90 mt-1 break-words">
                      {m.topic}
                    </p>

                    <p className="text-sm mt-3 opacity-90 leading-6">
                      📅 {formatDate(m.date)}
                      <br />
                      ⏰ {formatTime(m.time)}
                      {m.endTime && ` - ${formatTime(m.endTime)}`}
                    </p>

                    <button
                      type="button"
                      disabled={
                        !canStartClass(m.date, m.time) ||
                        isClassEnded(m.date, m.endTime)
                      }
                      onClick={() =>
                        navigate(`/teacher/meeting/${m.meetingId}`, {
                          state: { meeting: m },
                        })
                      }
                      className={`w-full py-2.5 sm:py-3 rounded-lg font-medium mt-4 ${
                        isClassEnded(m.date, m.endTime)
                          ? "bg-red-400 text-white cursor-not-allowed"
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
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => navigate("/teacher/create-class")}
              className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[120px]"
            >
              <Video className="text-indigo-600 mb-3" size={28} />
              <span className="text-lg font-semibold text-black text-center">
                Create New Class
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/teacher/today-meetings")}
              className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[120px]"
            >
              <Calendar className="text-indigo-600 mb-3" size={28} />
              <span className="text-lg font-semibold text-black text-center">
                Today’s Meetings
              </span>
              <span className="text-sm text-indigo-600 mt-1 text-center">
                {todaysMeetings.length} meeting(s)
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/teacher/notices")}
              className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[120px]"
            >
              <Bell className="text-indigo-600 mb-3" size={28} />
              <span className="text-lg font-semibold text-black text-center">
                Notices
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/teacher/add-student")}
              className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[120px]"
            >
              <UserPlus className="text-indigo-600 mb-3" size={28} />
              <span className="text-lg font-semibold text-black text-center">
                Add User
              </span>
            </button>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
        <div className="max-w-7xl mx-auto flex justify-around py-2">
          {bottomNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.route;

            return (
              <button
                type="button"
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`flex flex-col items-center text-[11px] sm:text-xs ${
                  isActive ? "text-indigo-600" : "text-gray-500"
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
