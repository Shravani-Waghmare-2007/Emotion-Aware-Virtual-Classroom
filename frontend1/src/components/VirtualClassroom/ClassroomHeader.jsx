// import { useNavigate } from "react-router-dom";
// import { Maximize, LogOut } from "lucide-react";

// const ClassroomHeader = ({ meeting }) => {
//   const navigate = useNavigate();

//   const handleFullscreen = () => {
//     const elem = document.documentElement;

//     if (!document.fullscreenElement) {
//       elem.requestFullscreen();
//     } else {
//       document.exitFullscreen();
//     }
//   };

//   return (
//     <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">

//       {/* LEFT SECTION */}
//       <div className="flex items-center gap-3">
//         <div>
//           <h2 className="text-xl font-semibold tracking-wide">
//             {meeting?.subject}
//           </h2>

//           <p className="text-sm opacity-90">
//             {meeting?.topic} • Std {meeting?.standard}
//           </p>
//         </div>

//         {/* LIVE BADGE */}
//         <span className="bg-red-500 text-xs px-2 py-1 rounded-full animate-pulse">
//           LIVE
//         </span>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="flex items-center gap-3">

//         <button
//           onClick={handleFullscreen}
//           className="bg-white/20 hover:bg-white/30 transition p-2 rounded-lg"
//         >
//           <Maximize size={18} />
//         </button>

//         <button
//           onClick={() => navigate("/teacher")}
//           className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg text-sm font-medium shadow"
//         >
//           <LogOut size={16} />
//           Leave
//         </button>

//       </div>
//     </div>
//   );
// };

// export default ClassroomHeader;



import { useNavigate } from "react-router-dom";
import { Maximize, LogOut } from "lucide-react";
import api from "../../api/axios";

const ClassroomHeader = ({ meeting }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleFullscreen = () => {
    const elem = document.documentElement;

    if (!document.fullscreenElement) {
      elem.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleLeave = async () => {
    try {
      if (!meeting?.meetingId) {
        alert("Meeting ID missing");
        return;
      }

      if (user?.role === "admin") {

        console.log("Ending Meeting ID:", meeting.meetingId);

        // 🔥 Force meetingId as string
        const meetingId = String(meeting.meetingId);

        const response = await api.put(
          `/admin/meetings/${meetingId}`,
          { isEnded: true }
        );

        console.log("Update Response:", response.data);

        navigate("/admin/manage-class");
      } else {
        navigate("/teacher");
      }

    } catch (err) {
      console.error("END ERROR:", err.response?.data || err.message);
      alert("Failed to end meeting");
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">

      {/* LEFT */}
      <div className="flex items-center gap-3">
        <div>
          <h2 className="text-xl font-semibold">
            {meeting?.subject}
          </h2>

          <p className="text-sm opacity-90">
            {meeting?.topic}
          </p>
        </div>

        <span className="bg-red-500 text-xs px-2 py-1 rounded-full animate-pulse">
          LIVE
        </span>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">

        <button
          onClick={handleFullscreen}
          className="bg-white/20 p-2 rounded-lg"
        >
          <Maximize size={18} />
        </button>

        <button
          onClick={handleLeave}
          className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-lg text-sm font-medium"
        >
          <LogOut size={16} />
          {user?.role === "admin" ? "End Meeting" : "Leave"}
        </button>

      </div>
    </div>
  );
};

export default ClassroomHeader;