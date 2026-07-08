// src/api/analyticsDummyData.js

export const analyticsOverview = {
  totalMeetings: 50,
  totalStudents: 120,
  averageEngagement: 82,
  totalAlerts: 35,
};

export const meetingHistory = [
  {
    id: 1,
    meetingId: "M001",
    meetingName: "DBMS Lecture",
    subject: "DBMS",
    teacher: "Ajita Patil",
    date: "03 Jul 2026",
    duration: "58 min",
    students: 45,
    attendance: 43,
    engagement: 84,
    alerts: 3,
  },
  {
    id: 2,
    meetingId: "M002",
    meetingName: "Operating System Unit 2",
    subject: "Operating System",
    teacher: "Ajita Patil",
    date: "05 Jul 2026",
    duration: "60 min",
    students: 42,
    attendance: 40,
    engagement: 81,
    alerts: 5,
  },
  {
    id: 3,
    meetingId: "M003",
    meetingName: "Computer Network Practical",
    subject: "Computer Network",
    teacher: "Ajita Patil",
    date: "07 Jul 2026",
    duration: "55 min",
    students: 48,
    attendance: 47,
    engagement: 91,
    alerts: 1,
  },
  {
    id: 4,
    meetingId: "M004",
    meetingName: "Python Basics",
    subject: "Python",
    teacher: "Ajita Patil",
    date: "10 Jul 2026",
    duration: "60 min",
    students: 46,
    attendance: 45,
    engagement: 88,
    alerts: 2,
  },
  {
    id: 5,
    meetingId: "M005",
    meetingName: "AI Introduction",
    subject: "Artificial Intelligence",
    teacher: "Ajita Patil",
    date: "12 Jul 2026",
    duration: "62 min",
    students: 44,
    attendance: 43,
    engagement: 86,
    alerts: 2,
  },
];

export const meetingAnalytics = {
  meetingId: "M001",

  meetingDetails: {
    meetingName: "DBMS Lecture",
    teacher: "Ajita Patil",
    subject: "DBMS",
    semester: "Semester 1",
    class: "TE-A",
    date: "03 Jul 2026",
    duration: "58 min",
    students: 45,
    attendance: 43,
    averageEngagement: 84,
  },

  teacherEmotion: {
    happy: 40,
    neutral: 55,
    sad: 5,
  },

  studentEmotion: {
    happy: 45,
    neutral: 30,
    sad: 15,
    fear: 5,
    disgust: 5,
  },

  topStudents: [
    {
      id: 1,
      name: "Shravani",
      score: 95,
    },
    {
      id: 2,
      name: "Rahul",
      score: 92,
    },
    {
      id: 3,
      name: "Priya",
      score: 90,
    },
    {
      id: 4,
      name: "Netra",
      score: 88,
    },
    {
      id: 5,
      name: "Rohit",
      score: 87,
    },
  ],

  attentionStudents: [
    {
      id: 1,
      name: "Netra",
      emotion: "Sad",
      score: 58,
    },
    {
      id: 2,
      name: "Amit",
      emotion: "Fear",
      score: 54,
    },
  ],

  studentAnalytics: [
    {
      id: 1,
      name: "Shravani",
      happy: 25,
      neutral: 18,
      sad: 2,
      fear: 0,
      score: 91,
      attendance: "Present",
    },
    {
      id: 2,
      name: "Netra",
      happy: 10,
      neutral: 11,
      sad: 9,
      fear: 4,
      score: 58,
      attendance: "Present",
    },
    {
      id: 3,
      name: "Rahul",
      happy: 15,
      neutral: 20,
      sad: 1,
      fear: 0,
      score: 94,
      attendance: "Present",
    },
    {
      id: 4,
      name: "Priya",
      happy: 28,
      neutral: 15,
      sad: 1,
      fear: 0,
      score: 96,
      attendance: "Present",
    },
  ],

  aiSummary: {
    totalStudents: 45,
    attendance: 43,
    averageEngagement: 84,
    summary:
      "Most students remained attentive throughout the lecture. Three students required additional attention. Maximum confusion was observed between 11:20 AM and 11:35 AM.",
    recommendation:
      "Revise Unit-2 and include one interactive quiz after 30 minutes.",
  },
};