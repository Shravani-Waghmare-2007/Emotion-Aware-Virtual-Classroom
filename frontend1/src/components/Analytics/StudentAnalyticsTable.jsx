import React from "react";
import { UserCheck } from "lucide-react";

const StudentAnalyticsTable = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">
        <UserCheck className="mx-auto text-slate-400 mb-3" size={45} />
        <h2 className="text-xl font-semibold text-slate-700">
          No Student Analytics Available
        </h2>
        <p className="text-slate-500 mt-2">
          Student analytics will appear after the meeting ends.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            👨‍🎓 Student Performance
          </h2>
          <p className="text-slate-500 mt-1">
            Individual student engagement and emotion score
          </p>
        </div>

        <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold text-sm">
          {students.length} Students
        </span>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-100 text-slate-700">
              <th className="px-4 py-3 text-left rounded-l-xl">Student</th>
              <th className="px-4 py-3 text-center">😊 Happy</th>
              <th className="px-4 py-3 text-center">😐 Neutral</th>
              <th className="px-4 py-3 text-center">😢 Sad</th>
              <th className="px-4 py-3 text-center">😨 Fear</th>
              <th className="px-4 py-3 text-center">📊 Score</th>
              <th className="px-4 py-3 text-center rounded-r-xl">
                Attendance
              </th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="border-b hover:bg-slate-50 transition"
              >
                <td className="px-4 py-4 font-semibold text-slate-800">
                  {student.name}
                </td>

                <td className="text-center">{student.happy}</td>

                <td className="text-center">{student.neutral}</td>

                <td className="text-center">{student.sad}</td>

                <td className="text-center">{student.fear}</td>

                <td className="text-center font-bold text-green-600">
                  {student.score}%
                </td>

                <td className="text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      student.attendance === "Present"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {student.attendance}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {students.map((student) => (
          <div
            key={student.id}
            className="border border-slate-200 rounded-2xl p-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">
                {student.name}
              </h3>

              <span className="font-bold text-green-600">
                {student.score}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>😊 Happy : {student.happy}</div>

              <div>😐 Neutral : {student.neutral}</div>

              <div>😢 Sad : {student.sad}</div>

              <div>😨 Fear : {student.fear}</div>
            </div>

            <div className="mt-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  student.attendance === "Present"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {student.attendance}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentAnalyticsTable;