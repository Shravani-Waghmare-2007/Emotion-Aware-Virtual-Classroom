import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, Pencil, Trash2 } from "lucide-react";
import api from "../../api/axios";
import {
  FaHome,
  FaUsers,
  FaChalkboardTeacher,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

export default function ManageClass() {
  const navigate = useNavigate();
  const [meetings, setMeetings] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const fetchMeetings = async () => {
    try {
      const res = await api.get("/admin/meetings");
      setMeetings(res.data || []);
    } catch (err) {
      console.error("Failed to load meetings", err);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  const handleDelete = async (meetingId) => {
    if (!window.confirm("Delete this meeting?")) return;

    try {
      await api.delete(`/admin/meetings/${meetingId}`);
      fetchMeetings();
    } catch (err) {
      alert("Failed to delete meeting");
    }
  };

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    const d = new Date();
    d.setHours(Number(hour));
    d.setMinutes(Number(minute));
    d.setSeconds(0);

    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const canStartClass = (date, time) => {
    if (!date || !time) return false;
    const start = new Date(`${date}T${time}`);
    return currentTime >= start;
  };

  return (
    <div className="min-h-screen bg-[#f3f7ff] flex flex-col">
      <div className="bg-blue-600 text-white px-4 py-3 text-center font-semibold">
        Manage Classes
      </div>

      <div className="flex-1 p-4 space-y-4 max-w-md mx-auto w-full">
        {meetings.length === 0 ? (
          <div className="bg-white rounded-xl p-4 text-center text-gray-500">
            No classes scheduled yet
          </div>
        ) : (
          meetings.map((cls) => {
            const manuallyEnded = cls.isEnded === true;
            const notStarted = !canStartClass(cls.date, cls.time);

            let buttonText = "Start Class";
            let buttonStyle = "bg-white text-blue-600";
            let disabled = false;

            if (manuallyEnded) {
              buttonText = "Class Ended";
              buttonStyle = "bg-red-500 text-white cursor-not-allowed";
              disabled = true;
            } else if (notStarted) {
              buttonText = "Class Not Started";
              buttonStyle = "bg-gray-300 text-gray-500 cursor-not-allowed";
              disabled = true;
            }

            return (
              <div
                key={cls.meetingId}
                className="bg-blue-500 text-white rounded-2xl p-4 relative shadow-lg"
              >
                <div className="absolute top-3 right-3 flex gap-3">
                  <Pencil
                    size={18}
                    className="cursor-pointer"
                    onClick={() =>
                      navigate("/admin/create-meeting", {
                        state: { isEdit: true, meeting: cls },
                      })
                    }
                  />
                  <Trash2
                    size={18}
                    className="cursor-pointer"
                    onClick={() => handleDelete(cls.meetingId)}
                  />
                </div>

                <h2 className="text-lg font-semibold">
                  {cls.subject || cls.title || "Live Class"}
                </h2>

                {cls.topic && (
                  <p className="text-sm opacity-90">
                    {cls.topic}
                  </p>
                )}

                <p className="text-sm opacity-90 mt-1">
                  📅 {formatDate(cls.date)}
                </p>

                <p className="text-sm opacity-90">
                  ⏰ {formatTime(cls.time)}
                  {cls.endTime ? ` - ${formatTime(cls.endTime)}` : ""}
                </p>

                <div className="flex items-center gap-2 text-sm mt-3">
                  <Users size={16} />
                  {cls.audience || cls.standard || cls.batch || "ALL"}
                </div>

                <button
                  disabled={disabled}
                  onClick={() =>
                    navigate(`/admin/meeting/${cls.meetingId}`, {
                      state: { meeting: cls },
                    })
                  }
                  className={`w-full font-semibold py-2 rounded-lg mt-4 transition ${buttonStyle}`}
                >
                  {buttonText}
                </button>

                <button
                  onClick={() =>
                    navigate(`/admin/analytics/${cls.meetingId}`, {
                      state: { meeting: cls },
                    })
                  }
                  className="w-full mt-3 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition"
                >
                  View Analytics
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="bg-white border-t flex justify-around py-2 text-xs">
        <Bottom icon={<FaHome />} label="Home" onClick={() => navigate("/admin")} />
        <Bottom icon={<FaUsers />} label="Students" onClick={() => navigate("/admin/students")} />
        <Bottom icon={<FaChalkboardTeacher />} label="Teachers" onClick={() => navigate("/admin/teachers")} />
        <Bottom icon={<FaChartBar />} label="Analytics" onClick={() => navigate("/admin/manage-class")} />
        <Bottom icon={<FaCog />} label="Setting" onClick={() => navigate("/admin/settings")} />
      </div>
    </div>
  );
}

const Bottom = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    className="flex flex-col items-center cursor-pointer text-gray-500 hover:text-blue-600 transition"
  >
    <div className="text-lg">{icon}</div>
    <span>{label}</span>
  </div>
);