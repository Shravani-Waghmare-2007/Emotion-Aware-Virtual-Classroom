import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, Clock, Users, BookOpen } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import TeacherBottomBar from "../../components/TeacherBottomBar";
import Analytics from "./AnalyticsLive";
// import TeacherEmotionCard from "../../components/Analytics/TeacherEmotionCard";
// import StudentEmotionCard from "../../components/Analytics/StudentEmotionCard";
// import TopStudents from "../../components/Analytics/TopStudents";
// import NeedAttention from "../../components/Analytics/NeedAttention";
// import StudentAnalyticsTable from "../../components/Analytics/StudentAnalyticsTable";
// import AIInsights from "../../components/Analytics/AIInsights";
// import ExportButtons from "../../components/Analytics/ExportButtons";

// import { meetingAnalytics } from "../../api/analyticsDummyData";

export default function MeetingAnalytics() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);

  const meeting = location.state?.meeting;
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-5 shadow-sm">

        <div className="max-w-7xl mx-auto">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 mb-4 hover:text-gray-200"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <h1 className="text-2xl font-semibold">
            Meeting Analytics
          </h1>

          <p className="text-sm mt-1 opacity-90">
            Complete analytics report for selected meeting.
          </p>

        </div>

      </header>

      {/* Body */}

      <main className="flex-1 px-3 sm:px-4 lg:px-5 py-5 pb-28">

        <div className="max-w-7xl mx-auto space-y-6">

          {/* Meeting Details */}

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">

                <BookOpen
                  className="text-indigo-600"
                  size={30}
                />

              </div>

              <div>

                <h2 className="text-2xl font-bold text-slate-800">
                  {meeting.meetingName}
                </h2>

                <p className="text-indigo-600 font-medium">
                  {meeting.subject}
                </p>

              </div>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

              <div className="bg-slate-50 rounded-2xl p-4">

                <Calendar
                  className="text-indigo-600 mb-2"
                  size={22}
                />

                <p className="text-sm text-slate-500">
                  Date
                </p>

                <h3 className="font-semibold">
                  {meeting.date}
                </h3>

              </div>

              <div className="bg-slate-50 rounded-2xl p-4">

                <Clock
                  className="text-green-600 mb-2"
                  size={22}
                />

                <p className="text-sm text-slate-500">
                  Duration
                </p>

                <h3 className="font-semibold">
                  {meeting.duration}
                </h3>

              </div>

              <div className="bg-slate-50 rounded-2xl p-4">

                <Users
                  className="text-purple-600 mb-2"
                  size={22}
                />

                <p className="text-sm text-slate-500">
                  Students
                </p>

                <h3 className="font-semibold">
                  {meeting.students}
                </h3>

              </div>

              <div className="bg-slate-50 rounded-2xl p-4">

                <Users
                  className="text-red-500 mb-2"
                  size={22}
                />

                <p className="text-sm text-slate-500">
                  Attendance
                </p>

                <h3 className="font-semibold">
                  {meeting.attendance}
                </h3>

              </div>

            </div>

          </div>

          {/* Teacher & Student Emotion */}

          <Analytics meetingId={meeting.meetingId} />
        </div>
      </main>

      {/* Bottom Navigation */}

      <TeacherBottomBar />

    </div>
  );
}