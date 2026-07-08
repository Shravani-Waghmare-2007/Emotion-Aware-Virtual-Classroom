import React from "react";
import { Trophy, Medal, Award, Star } from "lucide-react";

const TopStudents = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">
        <Trophy className="mx-auto text-yellow-500 mb-3" size={45} />
        <h2 className="text-xl font-semibold text-slate-700">
          No Top Students Found
        </h2>
        <p className="text-slate-500 mt-2">
          Top performers will appear here after meeting analysis.
        </p>
      </div>
    );
  }

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return <Trophy className="text-yellow-500" size={28} />;
      case 1:
        return <Medal className="text-gray-500" size={28} />;
      case 2:
        return <Award className="text-orange-500" size={28} />;
      default:
        return <Star className="text-indigo-500" size={24} />;
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            🏆 Top Performing Students
          </h2>
          <p className="text-slate-500 mt-1">
            Students with highest engagement score
          </p>
        </div>

        <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold text-sm">
          Top {students.length}
        </span>
      </div>

      {/* Student Cards */}
      <div className="space-y-4">
        {students.map((student, index) => (
          <div
            key={student.id}
            className="flex items-center justify-between border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                {getRankIcon(index)}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  {student.name}
                </h3>

                <p className="text-sm text-slate-500">
                  Rank #{index + 1}
                </p>
              </div>
            </div>

            <div className="text-right">
              <h3 className="text-2xl font-bold text-green-600">
                {student.score}%
              </h3>

              <p className="text-sm text-slate-500">
                Engagement
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 bg-green-50 border border-green-100 rounded-2xl p-4">
        <p className="text-green-700 text-sm">
          🎉 These students showed the highest engagement and
          positive participation during the meeting.
        </p>
      </div>
    </div>
  );
};

export default TopStudents;