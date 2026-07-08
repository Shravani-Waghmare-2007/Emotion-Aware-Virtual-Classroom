import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  User,
  Play,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api/axios";
import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentClasses() {
  const navigate = useNavigate();

  const student =
    JSON.parse(localStorage.getItem("user")) || {
      name: "Student",
    };

  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      const batch = student.batch || "ALL";

      const res = await api.get(
        `/teacher/meetings/batch/${batch}`
      );

      setMeetings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (time) =>
    new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const canJoinClass = (date, time) => {
    const now = new Date();

    const start = new Date(`${date}T${time}`);

    return now >= start;
  };

  const isClassEnded = (date, endTime) => {
    if (!endTime) return false;

    const now = new Date();

    const end = new Date(`${date}T${endTime}`);

    return now > end;
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-24">

      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-5 shadow">

        <div className="flex items-center gap-3">

          <button onClick={() => navigate("/student")}>
            <ArrowLeft size={28} />
          </button>

          <h1 className="text-3xl font-semibold">
            My Classes
          </h1>

        </div>

      </header>

      {/* Info Card */}

      <div className="px-4 mt-5">

        <div className="bg-white rounded-3xl shadow p-5 flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">

            <CalendarDays
              className="text-blue-600"
              size={28}
            />

          </div>

          <div>

            <h2 className="text-lg font-semibold">
              Your Scheduled Classes
            </h2>

            <p className="text-gray-500 text-sm">
              Classes created by your admin will appear here.
              Join them on time!
            </p>

          </div>

        </div>

      </div>

      {/* Meeting List */}

      <div className="px-4 mt-6">

        {meetings.length === 0 ? (

          <div className="text-center text-2xl text-gray-500 mt-24">
            No Classes Available
          </div>

        ) : (

          <div className="grid gap-5">

                       {meetings.map((m) => (
              <div
                key={m.meetingId}
                className="bg-blue-500 text-white rounded-2xl p-5 relative shadow-lg max-w-md"
              >
                <h3 className="text-2xl font-bold break-words">
                  {m.subject}
                </h3>

                <p className="mt-1 opacity-90">
                  {m.topic}
                </p>

                <div className="mt-4 space-y-2 text-sm">

                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    <span>{formatDate(m.date)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock3 size={16} />
                    <span>
                      {formatTime(m.time)}
                      {m.endTime &&
                        ` - ${formatTime(m.endTime)}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>Teacher</span>
                  </div>

                </div>

                <button
                  onClick={() =>
                    navigate(`/student/meeting/${m.meetingId}`, {
                      state: { meeting: m },
                    })
                  }
                  disabled={
                    !canJoinClass(m.date, m.time) ||
                    isClassEnded(m.date, m.endTime)
                  }
                  className={`w-full mt-5 py-3 rounded-xl font-semibold transition ${
                    isClassEnded(m.date, m.endTime)
                      ? "bg-red-500 cursor-not-allowed"
                      : !canJoinClass(m.date, m.time)
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-white text-blue-600 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Play size={18} />

                    <span>
                      {isClassEnded(m.date, m.endTime)
                        ? "Class Ended"
                        : !canJoinClass(m.date, m.time)
                        ? "Class Not Started"
                        : "Join Class"}
                    </span>
                  </div>
                </button>
              </div>
            ))}

          </div>
        )}

      </div>

      <StudentBottomBar />

    </div>
  );
} 