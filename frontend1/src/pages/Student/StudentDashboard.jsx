import { Bell, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api/axios";
import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentDashboard() {
  const navigate = useNavigate();
  

  const student = JSON.parse(localStorage.getItem("user")) || {
  name: "Student",
};

  const [studentMeetings, setStudentMeetings] = useState([]);

  

  const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB");

const formatTime = (time) =>
  new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });



useEffect(() => {
  fetchMeetings();
}, []);

const fetchMeetings = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    const batch = user?.batch || "ALL";

    const res = await api.get(`/teacher/meetings/batch/${batch}`);

    setStudentMeetings(res.data);

  } catch (err) {
    console.log(err);
  }
};


const getMeetingStatus = (meeting) => {
  const now = new Date();

  // Meeting Start Time
  const start = new Date(`${meeting.date}T${meeting.time}`);

  // Meeting End Time
  const end = new Date(`${meeting.date}T${meeting.endTime}`);

  if (now < start) {
    return {
      text: "Meeting Not Started",
      bg: "bg-gray-400",
      textColor: "text-white",
      disabled: true,
    };
  }

  if (now >= start && now <= end) {
    return {
      text: "Join Meeting",
      bg: "bg-white",
      textColor: "text-blue-600",
      disabled: false,
    };
  }

  return {
    text: "Meeting Ended",
    bg: "bg-red-500",
    textColor: "text-white",
    disabled: true,
  };
};

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-6 rounded-b-3xl shadow">
        <h1 className="text-2xl font-bold">My Dashboard</h1>
        <p className="mt-2 text-sm">Welcome, {student.name}</p>
      </header>

      <main className="flex-1 px-4 py-5 space-y-5">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow p-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl">
            {student.name.charAt(0)}
          </div>

          <div>
            <h2 className="text-xl font-semibold">{student.name}</h2>
            <p className="text-gray-500">Student Dashboard</p>
          </div>
        </div>

        {/* Upcoming Class */}

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-4 sm:p-5">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-lg sm:text-xl font-semibold text-black">
      Upcoming Classes
    </h2>

    <span className="text-sm text-gray-500">
      {studentMeetings.length} class(es)
    </span>
  </div>

  {studentMeetings.length === 0 ? (
    <p className="text-sm text-gray-400">
      No upcoming classes
    </p>
  ) : (
    <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
      {studentMeetings.map((m) => (
        <div
          key={m.meetingId}
          className="min-w-[280px] sm:min-w-[320px] lg:min-w-[360px] bg-blue-500 text-white rounded-2xl p-4 relative shadow-sm flex-shrink-0 snap-start"
        >
          <h3 className="text-lg sm:text-xl font-semibold break-words">
            {m.subject}
          </h3>

          <p className="text-sm opacity-90 mt-1 break-words">
            {m.topic}
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p>📅 {formatDate(m.date)}</p>

            <p>
              ⏰ {formatTime(m.time)}
              {m.endTime && ` - ${formatTime(m.endTime)}`}
            </p>

            <div className="flex justify-between">
              <span>🎓 {m.standard}</span>

              <span>👥 {m.students_count}</span>
            </div>
          </div>

        {(() => {
  const status = getMeetingStatus(m);

  return (
    <button
      disabled={status.disabled}
      onClick={() => {
        if (!status.disabled) {
           navigate(`/student/meeting/${m.meetingId}`, {
  state: {
    meeting: m,
  },
});
        }
      }}
      className={`w-full py-3 rounded-lg font-medium mt-5 transition-all duration-300
        ${status.bg}
        ${status.textColor}
        ${
          status.disabled
            ? "cursor-not-allowed"
            : "hover:scale-105 hover:bg-gray-100"
        }`}
    >
      <div className="flex items-center justify-center gap-2">
        <Play size={18} />
        <span>{status.text}</span>
      </div>
    </button>
  );
})()}

          
        </div>
      ))}
    </div>
  )}
</div>
        
                {/* Notice Board */}

        <div className="bg-white rounded-3xl shadow p-5">

          <button
            onClick={() => navigate("/student/notices")}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">

                <Bell className="text-indigo-600" size={22} />

              </div>

              <div className="text-left">

                <h3 className="text-lg font-semibold">
                  Notice Board
                </h3>

                <p className="text-sm text-gray-500">
                  Check latest announcements
                </p>

              </div>

            </div>

            <span className="text-2xl text-gray-400">
              &gt;
            </span>

          </button>

        </div>

      </main>

      
      <StudentBottomBar />

    </div>
  );
}