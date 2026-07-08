import { useNavigate } from "react-router-dom";
import AdminBottomBar from "../../components/AdminBottomBar";

export default function Settings() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/"); // Welcome screen
  };

  return (
    <div className="min-h-screen bg-[#f3f7ff] pb-24">
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>

        {/* Profile Card */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold">Admin User</h3>
          <p className="text-sm text-gray-500">System Administrator</p>

          <button
            onClick={() => navigate("/admin/edit-profile")}
            className="mt-3 border px-4 py-1 rounded"
          >
            Edit Profile
          </button>
        </div>

        {/* AI Settings (UI only) */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold mb-2">AI & Emotion Detection</h3>

          <Toggle label="Enable Emotion Tracking" />
          <Toggle label="Camera Enforcement" />
          <Toggle label="Auto Alerts" />
        </div>

        {/* Sign Out */}
        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-3 rounded font-semibold"
        >
          Sign Out
        </button>
      </div>

      <AdminBottomBar active="setting" />
    </div>
  );
}

const Toggle = ({ label }) => (
  <div className="flex justify-between items-center py-2">
    <span className="text-sm">{label}</span>
    <input type="checkbox" defaultChecked />
  </div>
);
