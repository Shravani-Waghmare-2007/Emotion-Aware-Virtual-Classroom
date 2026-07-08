import {
  ArrowLeft,
  Users,
  Home,
  BarChart2,
  Settings,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useMeetings } from "../../context/MeetingContext";
import { useEffect, useMemo, useState } from "react";
import { socket } from "../../socket";

export default function TodayMeetings() {
  const navigate = useNavigate();
  const { meetings } = useMeetings();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [socketStatus, setSocketStatus] = useState("connecting...");

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onConnect = () => setSocketStatus(`connected:${socket.id}`);
    const onDisconnect = () => setSocketStatus("disconnected");
    const onErr = () => setSocketStatus("error");

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onErr);

    setSocketStatus(socket.connected ? `connected:${socket.id}` : "connecting...");

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onErr);
    };
  }, []);

  const adminMeetings = useMemo(
    () => meetings.filter((m) => m.createdBy === "admin"),
    [meetings]
  );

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
    d.setHours(Number(hour));
    d.setMinutes(Number(minute));
    d.setSeconds(0);

    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const canStartClass = (date, time) => {
    if (!date || !time) return false;
    const start = new Date(`${date}T${time}`);
    return currentTime >= start;
  };

  const startClass = (cls) => {
    if (!cls?.meetingId) {
      alert("meetingId missing in meeting object");
      return;
    }

    socket.emit("join_meeting", { meetingId: cls.meetingId });

    socket.emit("class_started", {
      meetingId: cls.meetingId,
      batch: cls.batch || cls.audience || "ALL",
      teacherName:
        localStorage.getItem("teacherName") ||
        localStorage.getItem("name") ||
        "Teacher",
      ts: Date.now(),
    });

    // ✅ Go to actual live Jitsi moderator page
    navigate(`/admin/meeting/${cls.meetingId}`, {
      state: { meeting: cls },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-blue-600 text-white p-4 flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <ArrowLeft className="cursor-pointer" onClick={() => navigate(-1)} />
          <h2 className="text-lg font-semibold">Today's Classes</h2>
        </div>

        <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
          Socket: {socketStatus}
        </span>
      </header>

      <main className="flex-1 p-4 space-y-4 max-w-md mx-auto w-full">
        {adminMeetings.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No meetings available
          </p>
        ) : (
          adminMeetings.map((cls) => {
            const manuallyEnded = cls.isEnded === true;
            const notStarted = !canStartClass(cls.date, cls.time);

            let buttonText = "Start Class";
            let buttonStyle = "bg-white text-blue-600";
            let disabled = false;

            if (manuallyEnded) {
              buttonText = "Class Ended";
              buttonStyle = "bg-red-500 text-white cursor-not-allowed";
              disabled = true;
            } else if (notStarted) {
              buttonText = "Class Not Started";
              buttonStyle = "bg-gray-300 text-gray-500 cursor-not-allowed";
              disabled = true;
            }

            return (
              <div
                key={cls.meetingId}
                className="bg-blue-500 text-white rounded-2xl p-4 relative shadow-lg"
              >
                <h2 className="text-lg font-semibold">{cls.subject}</h2>

                {cls.topic && (
                  <p className="text-sm opacity-90">{cls.topic}</p>
                )}

                <p className="text-sm opacity-90 mt-1">
                  📅 {formatDate(cls.date)}
                </p>

                <p className="text-sm opacity-90">
                  ⏰ {formatTime(cls.time)}
                  {cls.endTime && ` - ${formatTime(cls.endTime)}`}
                </p>

                <div className="flex items-center gap-2 text-sm mt-3">
                  <Users size={16} />
                  {cls.audience || cls.batch || "ALL"}
                </div>

                <button
                  disabled={disabled}
                  onClick={() => startClass(cls)}
                  className={`w-full font-semibold py-2 rounded-lg mt-4 transition ${buttonStyle}`}
                >
                  {buttonText}
                </button>
              </div>
            );
          })
        )}
      </main>

      <nav className="bg-white border-t flex justify-around py-2 sm:hidden">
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
    </div>
  );
}