import React from "react";
import { AlertTriangle, User, TrendingDown } from "lucide-react";

const NeedAttention = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">
        <AlertTriangle className="mx-auto text-green-500 mb-3" size={45} />
        <h2 className="text-xl font-semibold text-slate-700">
          Great News!
        </h2>

        <p className="text-slate-500 mt-2">
          No students require additional attention in this meeting.
        </p>
      </div>
    );
  }

  const getEmotionColor = (emotion) => {
    switch (emotion.toLowerCase()) {
      case "sad":
        return "bg-red-100 text-red-700";

      case "fear":
        return "bg-orange-100 text-orange-700";

      case "neutral":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            ⚠ Students Needing Attention
          </h2>

          <p className="text-slate-500 mt-1">
            Students with low engagement or negative emotions.
          </p>
        </div>

        <div className="bg-red-100 p-3 rounded-2xl">
          <AlertTriangle className="text-red-600" size={28} />
        </div>
      </div>

      {/* Student List */}

      <div className="space-y-4">
        {students.map((student) => (
          <div
            key={student.id}
            className="flex items-center justify-between border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 rounded-full p-3">
                <User className="text-slate-600" size={22} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  {student.name}
                </h3>

                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${getEmotionColor(
                    student.emotion
                  )}`}
                >
                  {student.emotion}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-red-500 font-bold">
                <TrendingDown size={18} />
                {student.score}%
              </div>

              <p className="text-xs text-slate-500 mt-1">
                Engagement Score
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendation */}

      <div className="mt-6 bg-red-50 border border-red-100 rounded-2xl p-4">
        <h3 className="font-semibold text-red-700 mb-2">
          Recommendation
        </h3>

        <p className="text-sm text-slate-600 leading-6">
          These students showed lower engagement or negative emotions during
          the session. Consider interacting with them individually, asking
          questions, or revising difficult concepts in the next lecture.
        </p>
      </div>
    </div>
  );
};

export default NeedAttention;