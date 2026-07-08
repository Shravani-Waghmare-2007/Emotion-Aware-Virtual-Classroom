import React from "react";
import {
  CalendarDays,
  Clock3,
  Users,
  TrendingUp,
  AlertTriangle,
  Eye,
  BookOpen,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const MeetingHistoryCards = ({ meetings }) => {
  const navigate = useNavigate();

  const handleView = (meeting) => {
    navigate(`/teacher/analytics/${meeting.meetingId}`, {
      state: { meeting },
    });
  };

  if (!meetings || meetings.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">
        <BookOpen className="mx-auto text-slate-400 mb-3" size={45} />
        <h2 className="text-xl font-semibold text-slate-700">
          No Meeting History
        </h2>
        <p className="text-slate-500 mt-2">
          Meeting analytics will appear here after classes are completed.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5">
      {/* Heading */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            📚 Meeting History
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            View analytics of all completed meetings.
          </p>
        </div>

        <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold text-sm">
          {meetings.length} Meetings
        </span>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            className="border border-slate-200 rounded-3xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            {/* Subject */}

            {/* Subject */}

<div className="flex items-center justify-between">
  <div>
    <h3 className="text-xl font-bold text-slate-800">
      {meeting.meetingName}
    </h3>

    <p className="text-indigo-600 font-medium mt-1">
      Subject : {meeting.subject}
    </p>

    <p className="text-sm text-slate-500 mt-1">
      Topic : {meeting.topic}
    </p>
  </div>

  <div className="bg-indigo-100 p-3 rounded-2xl">
    <BookOpen className="text-indigo-600" size={28} />
  </div>
</div>

            {/* Info */}

            <div className="grid grid-cols-2 gap-4 mt-6">

              <div className="flex items-center gap-2 text-slate-600">
                <CalendarDays size={18} />
                <span>{meeting.date}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
              <Clock3 size={18} />
              <span>
                {meeting.time} • 60 min
              </span>
            </div>

              <div className="flex items-center gap-2 text-slate-600">
                <Users size={18} />
                <span>{meeting.students} Students</span>
              </div>

              <div className="flex items-center gap-2 text-green-600 font-semibold">
                <TrendingUp size={18} />
                <span>{meeting.engagement}%</span>
              </div>
            </div>

            {/* Attendance */}

            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">
                  Attendance
                </span>

                <span className="font-semibold text-slate-700">
                  {meeting.attendance} / {meeting.students}
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{
                    width: `${
                      (meeting.attendance / meeting.students) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Engagement */}

            <div className="mt-5">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">
                  Engagement
                </span>

                <span className="font-semibold text-green-600">
                  {meeting.engagement}%
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${meeting.engagement}%`,
                  }}
                />
              </div>
            </div>

            {/* Alerts */}

            <div className="mt-6 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={20}
                  className="text-red-500"
                />

                <span className="font-medium text-slate-700">
                  Alerts :
                </span>

                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">
                  {meeting.alerts}
                </span>
              </div>

              <button
                onClick={() => handleView(meeting)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl transition-all"
              >
                <Eye size={18} />

                View Analytics
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeetingHistoryCards;