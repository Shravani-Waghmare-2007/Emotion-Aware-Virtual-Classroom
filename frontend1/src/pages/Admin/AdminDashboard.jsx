

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserShield,
  FaUsers,
  FaChalkboardTeacher,
  FaVideo,
  FaPlus,
  FaUserPlus,
  FaLayerGroup,
  FaHome,
  FaChartBar,
  FaCog
} from "react-icons/fa";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [teacherCount, setTeacherCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [activeClassCount, setActiveClassCount] = useState(0);
  const [totalClassCount, setTotalClassCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const teacherRes = await api.get("/admin/teacher-count");
        const studentRes = await api.get("/admin/student-count");
        const activeClassRes = await api.get("/admin/active-class-count");
        const totalClassRes = await api.get("/admin/total-class-count");

        setTeacherCount(teacherRes.data.teachers);
        setStudentCount(studentRes.data.students);
        setActiveClassCount(activeClassRes.data.activeClasses);
        setTotalClassCount(totalClassRes.data.totalClasses);
      } catch (error) {
        console.error("Dashboard count error:", error);
      }
    };
    fetchCounts();
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">

      {/* Top Bar */}
      <div className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
        <FaBars />
        <h1 className="font-semibold">Admin Dashboard</h1>
        <div className="flex gap-3">
          <FaSearch />
          <FaBell />
        </div>
      </div>

      {/* Admin Card */}
      <div className="p-4">
        <div className="bg-white rounded-2xl p-8 shadow">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
              <FaUserShield size={30} />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Admin User</h2>
              <p className="text-sm text-gray-500">System Administrator</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <MiniStat
              title="Teachers"
              value={teacherCount}
              icon={<FaChalkboardTeacher />}
            />
            <MiniStat
              title="Students"
              value={studentCount}
              icon={<FaUsers />}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 px-5">
        <Stat
          title="Active Classes"
          value={activeClassCount}
          icon={<FaLayerGroup />}
        />
        <Stat
          title="Total Classes"
          value={totalClassCount}
          icon={<FaLayerGroup />}
        />
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4 p-4">
        <Action
          icon={<FaVideo />}
          text="Create Meeting"
          onClick={() => navigate("/admin/create-meeting")} // ✅ FIXED
        />
        <Action
          icon={<FaPlus />}
          text="Notices"
          onClick={() => navigate("/admin/notices")}
        />
        <Action
          icon={<FaUserPlus />}
          text="Add User"
          onClick={() => navigate("/admin/add-user")}
        />
        <Action
          icon={<FaLayerGroup />}
          text="Manage Class"
          onClick={() => navigate("/admin/manage-class")}
        />
      </div>

      {/* Bottom Navigation */}
      <div className="mt-auto bg-white border-t flex justify-around py-2 text-xs">
        <Bottom
          icon={<FaHome />}
          label="Home"
          active
          onClick={() => navigate("/admin")}
        />
        <Bottom
          icon={<FaUsers />}
          label="Students"
          onClick={() => navigate("/admin/students")}
        />
        <Bottom
          icon={<FaChalkboardTeacher />}
          label="Teachers"
          onClick={() => navigate("/admin/teachers")}
        />
        <Bottom
          icon={<FaChartBar />}
          label="Analytics"
        />
        <Bottom
          icon={<FaCog />}
          label="Setting"
          onClick={() => navigate("/admin/settings")}
        />
      </div>
    </div>
  );
}

/* ===== Reusable Components ===== */

const MiniStat = ({ title, value, icon }) => (
  <div className="bg-[#f5f9ff] rounded-xl p-3">
    <div className="text-blue-600">{icon}</div>
    <h3 className="font-bold">{value}</h3>
    <p className="text-xs">{title}</p>
  </div>
);

const Stat = ({ title, value, icon }) => (
  <div className="bg-white rounded-2xl p-4 shadow">
    <div className="text-blue-600 text-xl">{icon}</div>
    <h3 className="text-xl font-bold">{value}</h3>
    <p className="text-sm">{title}</p>
  </div>
);

const Action = ({ icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white rounded-2xl p-5 flex flex-col items-center shadow cursor-pointer hover:bg-blue-50"
  >
    <div className="text-blue-600 text-2xl mb-2">{icon}</div>
    <span className="text-sm font-semibold">{text}</span>
  </button>
);

const Bottom = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    className={`flex flex-col items-center cursor-pointer ${
      active ? "text-blue-600" : "text-gray-500"
    }`}
  >
    <div className="text-lg">{icon}</div>
    <span>{label}</span>
  </div>
);


