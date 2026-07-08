import React from "react";
import {
  Smile,
  Meh,
  Frown,
  Angry,
  AlertTriangle,
  Users,
} from "lucide-react";

const StudentEmotionCard = ({ studentEmotion }) => {
  if (!studentEmotion) return null;

  const emotions = [
    {
      label: "Happy",
      value: studentEmotion.happy,
      icon: <Smile size={20} />,
      color: "bg-green-500",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    {
      label: "Neutral",
      value: studentEmotion.neutral,
      icon: <Meh size={20} />,
      color: "bg-yellow-500",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    },
    {
      label: "Sad",
      value: studentEmotion.sad,
      icon: <Frown size={20} />,
      color: "bg-blue-500",
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
    {
      label: "Fear",
      value: studentEmotion.fear,
      icon: <AlertTriangle size={20} />,
      color: "bg-orange-500",
      bg: "bg-orange-100",
      text: "text-orange-700",
    },
    {
      label: "Disgust",
      value: studentEmotion.disgust,
      icon: <Angry size={20} />,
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
            👨‍🎓 Student Emotion Analysis
          </h2>

          <p className="text-slate-500 mt-1">
            Overall emotion distribution of students
          </p>
        </div>

        <div className="bg-indigo-100 p-3 rounded-2xl">
          <Users className="text-indigo-600" size={28} />
        </div>
      </div>

      {/* Emotion Progress */}
      <div className="space-y-5">
        {emotions.map((emotion, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl ${emotion.bg}`}
              >
                <span className={emotion.text}>{emotion.icon}</span>

                <span className={`font-semibold ${emotion.text}`}>
                  {emotion.label}
                </span>
              </div>

              <span className="font-bold text-slate-700">
                {emotion.value}%
              </span>
            </div>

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
      <div className="mt-8 bg-green-50 rounded-2xl p-4 border border-green-100">
        <h3 className="font-semibold text-green-700 mb-2">
          Student Emotion Summary
        </h3>

        <p className="text-sm text-slate-600 leading-6">
          Most students remained
          <span className="font-semibold text-green-600">
            {" "}
            engaged and attentive
          </span>{" "}
          throughout the session. A small percentage of students
          showed signs of sadness or confusion, indicating that
          additional explanation may be beneficial.
        </p>
      </div>
    </div>
  );
};

export default StudentEmotionCard;