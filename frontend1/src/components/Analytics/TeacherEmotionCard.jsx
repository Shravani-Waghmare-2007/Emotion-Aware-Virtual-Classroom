import React from "react";
import {
  Smile,
  Meh,
  Frown,
  TrendingUp,
} from "lucide-react";

const TeacherEmotionCard = ({ teacherEmotion }) => {
  if (!teacherEmotion) return null;

  const emotions = [
    {
      label: "Happy",
      value: teacherEmotion.happy,
      icon: <Smile size={20} />,
      color: "bg-green-500",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    {
      label: "Neutral",
      value: teacherEmotion.neutral,
      icon: <Meh size={20} />,
      color: "bg-yellow-500",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    },
    {
      label: "Sad",
      value: teacherEmotion.sad,
      icon: <Frown size={20} />,
      color: "bg-red-500",
      bg: "bg-red-100",
      text: "text-red-700",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            👩‍🏫 Teacher Emotion Analysis
          </h2>

          <p className="text-slate-500 mt-1">
            Emotion distribution during this meeting
          </p>
        </div>

        <div className="bg-indigo-100 p-3 rounded-2xl">
          <TrendingUp
            className="text-indigo-600"
            size={28}
          />
        </div>
      </div>

      {/* Emotion Cards */}

      <div className="space-y-5">
        {emotions.map((emotion, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl ${emotion.bg}`}
              >
                <span className={emotion.text}>
                  {emotion.icon}
                </span>

                <span
                  className={`font-semibold ${emotion.text}`}
                >
                  {emotion.label}
                </span>
              </div>

              <span className="font-bold text-slate-700">
                {emotion.value}%
              </span>
            </div>

            {/* Progress */}

            <div className="w-full bg-slate-200 rounded-full h-3">
              <div
                className={`${emotion.color} h-3 rounded-full transition-all duration-700`}
                style={{
                  width: `${emotion.value}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}

      <div className="mt-8 bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
        <h3 className="font-semibold text-indigo-700 mb-2">
          Summary
        </h3>

        <p className="text-sm text-slate-600 leading-6">
          The teacher maintained a
          <span className="font-semibold text-green-600">
            {" "}
            positive teaching environment
          </span>
          . Most of the session remained neutral and
          focused, indicating consistent classroom
          delivery with minimal negative emotions.
        </p>
      </div>
    </div>
  );
};

export default TeacherEmotionCard;