import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaChalkboardTeacher,
  FaChartBar,
  FaCog
} from "react-icons/fa";

export default function AdminBottomBar({ active }) {
  const navigate = useNavigate();

  const Item = ({ icon, label, path, isActive }) => (
    <div
      onClick={() => navigate(path)}
      className={`flex flex-col items-center cursor-pointer ${
        isActive ? "text-blue-600" : "text-gray-500"
      }`}
    >
      <div className="text-lg">{icon}</div>
      <span className="text-xs">{label}</span>
    </div>
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 text-xs z-50">
      <Item
        icon={<FaHome />}
        label="Home"
        path="/admin"
        isActive={active === "home"}
      />
      <Item
        icon={<FaUsers />}
        label="Students"
        path="/admin/students"
        isActive={active === "students"}
      />
      <Item
        icon={<FaChalkboardTeacher />}
        label="Teachers"
        path="/admin/teachers"
        isActive={active === "teachers"}
      />
      <Item
        icon={<FaChartBar />}
        label="Analytics"
        path="/admin/analytics"
        isActive={active === "analytics"}
      />
      <Item
        icon={<FaCog />}
        label="Setting"
        path="/admin/settings"
        isActive={active === "setting"}
      />
    </div>
  );
}
