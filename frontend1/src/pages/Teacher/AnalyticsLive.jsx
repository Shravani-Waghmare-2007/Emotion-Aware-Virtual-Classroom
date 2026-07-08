
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  User,
  GraduationCap,
  BookOpen,
  Smile,
} from "lucide-react";
import { socket } from "../../socket";

const API_BASE = "http://127.0.0.1:5001";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
];

export default function Analytics({ meetingId }) {
  const [chartData, setChartData] = useState([]);
  const [perStudentData, setPerStudentData] = useState({});
  const [leaderboard, setLeaderboard] = useState([]);

  // Teacher Info
  const [teacher, setTeacher] = useState({
    name: "Teacher",
    emotion: "No Data",
  });

  // ================= CLASS ANALYTICS =================

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/emotion/analytics/${meetingId}`
      );

      const formatted = Object.entries(res.data || {}).map(
        ([emotion, count]) => ({
          name: emotion,
          value: count,
        })
      );

      setChartData(formatted);

    } catch (err) {
      console.error(err);
    }
  }, [meetingId]);

  // ================= PER STUDENT =================

  const fetchPerStudent = useCallback(async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/emotion/per-student/${meetingId}`
      );

      const students = res.data?.students || {};

      Object.keys(students).forEach((id) => {
  if (!students[id].emotions) {
    students[id].emotions = [];
  }
});

      setPerStudentData(students);
      setLeaderboard(res.data?.leaderboard || []);

      // Find Teacher

      const teacherEntry = Object.values(students).find(
        (u) => u.role === "teacher"
      );

      if (teacherEntry) {
        setTeacher({
          name: teacherEntry.name,
          emotion:
            teacherEntry.emotions[
              teacherEntry.emotions.length - 1
            ] || "No Data",
        });
      }

    } catch (err) {
      console.error(err);
    }
  }, [meetingId]);

  // ================= INITIAL LOAD =================

  useEffect(() => {
    if (!meetingId) return;

    fetchAnalytics();
    fetchPerStudent();

    const interval = setInterval(() => {
      fetchAnalytics();
      fetchPerStudent();
    }, 5000);

    return () => clearInterval(interval);

  }, [meetingId, fetchAnalytics, fetchPerStudent]);

  // ================= SOCKET =================

  useEffect(() => {

    const handler = (data) => {
      if (data.meetingId !== meetingId) return;

      fetchAnalytics();
      fetchPerStudent();
    };

    socket.on("emotion_update", handler);

    return () => {
      socket.off("emotion_update", handler);
    };

  }, [meetingId, fetchAnalytics, fetchPerStudent]);

  const totalStudents = Object.values(perStudentData).filter(
    (u) => u.role === "student"
  ).length;

  return (
  <div className="min-h-full bg-slate-100 p-6 rounded-xl overflow-auto">

    {/* ================= HEADER ================= */}

    <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
      📊 Live Class Emotion Analytics
    </h1>

    {/* ================= TOP CARDS ================= */}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

      {/* Teacher */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-3 mb-4">

          <User className="text-blue-600" size={28} />

          <h2 className="text-xl font-bold">
            Teacher
          </h2>

        </div>

        <h3 className="text-2xl font-semibold text-blue-700">
          {teacher.name}
        </h3>

        <p className="mt-3 text-lg">
          Current Emotion :
          <span className="ml-2 font-bold text-green-600">
            {teacher.emotion}
          </span>
        </p>

      </div>

      {/* Students */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-3 mb-4">

          <Users className="text-indigo-600" size={28} />

          <h2 className="text-xl font-bold">
            Students
          </h2>

        </div>

        <h3 className="text-4xl font-bold text-indigo-700">
          {totalStudents}
        </h3>

        <p className="text-gray-500 mt-2">
          Students Participated
        </p>

      </div>

    </div>

    {/* ================= PIE CHART ================= */}

    <div className="bg-white rounded-2xl shadow-lg p-6 mb-10">

      <h2 className="text-2xl font-bold text-center mb-5">
        Overall Class Emotion
      </h2>

      {chartData.length === 0 ? (

        <div className="text-center py-20 text-gray-500">
          No Emotion Data
        </div>

      ) : (

        <ResponsiveContainer width="100%" height={420}>

          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={150}
              label
            >

              {chartData.map((item, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />

              ))}

            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>

        </ResponsiveContainer>

      )}

    </div>

    {/* ================= LEADERBOARD ================= */}

    <div className="bg-white rounded-2xl shadow-lg p-6 mb-10">

      <h2 className="text-2xl font-bold mb-5">
        🏆 Top Students
      </h2>

      {leaderboard.length === 0 ? (

        <p>No Leaderboard Data</p>

      ) : (

        leaderboard.map((student, index) => (

          <div
            key={index}
            className="flex justify-between items-center border-b py-3"
          >

            <div>

              <h3 className="font-bold text-lg">

                {index === 0 && "🥇 "}
                {index === 1 && "🥈 "}
                {index === 2 && "🥉 "}

                {student.name || student.studentId}

              </h3>

            </div>

            <div className="font-bold text-blue-600">
              {student.score}
            </div>

          </div>

        ))

      )}

    </div>

    {/* ================= PER STUDENT ================= */}

    <div>

      <h2 className="text-3xl font-bold mb-6">
        👨‍🎓 Student Emotion Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {Object.keys(perStudentData).length === 0 ? (

          <p>No Student Data</p>

        ) : (

          Object.entries(perStudentData).map(([id, student]) => (

            <div
              key={id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >

              <div className="flex items-center gap-3 mb-4">

                {student.role === "teacher" ? (

                  <User
                    className="text-blue-600"
                    size={28}
                  />

                ) : (

                  <GraduationCap
                    className="text-green-600"
                    size={28}
                  />

                )}

                <div>

                  <h3 className="text-xl font-bold">

                    {student.name}

                  </h3>

                  <p className="text-gray-500 capitalize">

                    {student.role}

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-2 mb-4">

                <Smile
                  className="text-yellow-500"
                  size={22}
                />

                <span className="font-semibold">

                  Current Emotion :

                </span>

                <span className="text-green-600 font-bold">

                  {
                    (student.emotions || [])[
                    (student.emotions || []).length - 1
                  ] || "No Data"
                                      
                  }

                </span>

              </div>

              <div className="mb-3">

                <span className="font-semibold">
                  Frames Captured :
                </span>

                <span className="ml-2">

                  {(student.emotions || []).length}

                </span>

              </div>

              <div className="bg-slate-100 rounded-xl p-3 max-h-40 overflow-auto">

                {(student.emotions || []).map((emotion, index) => (

                  <div
                    key={index}
                    className="flex justify-between border-b py-1"
                  >

                    <span>

                      Frame {index + 1}

                    </span>

                    <span className="font-semibold text-blue-700">

                      {emotion}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  </div>
);

}