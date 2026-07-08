import React from "react";
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaChartLine,
  FaExclamationTriangle,
} from "react-icons/fa";

const OverviewCards = ({ overview }) => {
  const cards = [
    {
      title: "Total Meetings",
      value: overview.totalMeetings,
      icon: <FaChalkboardTeacher size={28} />,
      bg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Total Students",
      value: overview.totalStudents,
      icon: <FaUserGraduate size={28} />,
      bg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Average Engagement",
      value: `${overview.averageEngagement}%`,
      icon: <FaChartLine size={28} />,
      bg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Total Alerts",
      value: overview.totalAlerts,
      icon: <FaExclamationTriangle size={28} />,
      bg: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="transition-all duration-300 bg-white border border-gray-200 shadow-md rounded-2xl hover:shadow-xl hover:-translate-y-1"
        >
          <div className="flex items-center justify-between p-6">
            <div>
              <p className="mb-2 text-sm font-medium text-gray-500">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold text-gray-800">
                {card.value}
              </h2>
            </div>

            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${card.bg}`}
            >
              <span className={card.iconColor}>{card.icon}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OverviewCards;