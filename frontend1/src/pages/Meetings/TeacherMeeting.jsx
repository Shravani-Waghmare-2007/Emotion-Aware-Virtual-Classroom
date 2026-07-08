
// // import EmotionDetector from "../../components/Emotion/EmotionDetector";
// import { useEffect, useMemo, useState,useRef } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { JaaSMeeting } from "@jitsi/react-sdk";
// import { BarChart3, PhoneOff, ToggleLeft, ToggleRight } from "lucide-react";
// import axios from "axios";
// import { socket } from "../../socket";
// import Analytics from "../Teacher/Analytics";

// const API_BASE = "http://127.0.0.1:5001";
// const JAAS_APP_ID =
// "vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb";

// export default function TeacherMeeting() {
// const { id } = useParams();
// const navigate = useNavigate();
// const location = useLocation();

// const meeting = useMemo(() => location.state?.meeting || {}, [location.state]);

// const meetingId = useMemo(
// () => (meeting?.meetingId || id || "").toString().trim(),
// [meeting, id]
// );

// const teacherName = useMemo(
// () => (meeting?.teacherName || "Teacher").toString().trim(),
// [meeting]
// );

// const [emotionEnabled, setEmotionEnabled] = useState(false);
// const [jitsiJwt, setJitsiJwt] = useState("");
// const [jwtLoading, setJwtLoading] = useState(true);
// const [showAnalytics, setShowAnalytics] = useState(false);
// const [studentCount, setStudentCount] = useState(1); // ✅ FIX: dynamic count


// // ================= FRAME CAPTURE =================

// const videoRef = useRef(null);
// const canvasRef = useRef(null);
// const streamRef = useRef(null);
// const intervalRef = useRef(null);

// // ================= FETCH JITSI TOKEN =================
// useEffect(() => {
// const fetchToken = async () => {
// try {
// const res = await axios.get(
// `${API_BASE}/api/jitsi/token/${meetingId}`,
// {
// params: { role: "teacher", name: teacherName },
// }
// );
// setJitsiJwt(res.data?.token || "");
// } catch (err) {
// console.error("JWT error:", err);
// } finally {
// setJwtLoading(false);
// }
// };


// if (meetingId) fetchToken();


// }, [meetingId, teacherName]);

// // ================= START EMOTION =================
// const startEmotion = () => {
// if (!meetingId) return;


// socket.emit("emotion_on", {
//   meetingId,
//   studentCount, // ✅ FIX: dynamic instead of 1
//   ts: Date.now(),
// });

// setEmotionEnabled(true);


// };

// // ================= STOP EMOTION =================
// const stopEmotion = () => {
// if (!meetingId) return;


// socket.emit("emotion_off", { meetingId });
// setEmotionEnabled(false);


// };

// // ================= TOGGLE =================
// // const toggleEmotion = () => {
// // emotionEnabled ? stopEmotion() : startEmotion();
// // };




// const toggleEmotion = () => {

//   if (!emotionEnabled) {

//     intervalRef.current = setInterval(() => {
//       captureFrame();
//     }, 5000);

//     startEmotion();

//   } else {

//     clearInterval(intervalRef.current);

//     stopEmotion();

//   }

// };


// // ================= START CAMERA =================

// useEffect(() => {
//   let mounted = true;

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: {
//           facingMode: "user",
//           width: 640,
//           height: 480,
//         },
//         audio: false,
//       });

//       if (!mounted) return;

//       streamRef.current = stream;

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         await videoRef.current.play();
//       }

//     } catch (err) {
//       console.error("Camera Error:", err);
//     }
//   };

//   startCamera();

//   return () => {
//     mounted = false;

//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop());
//     }
//   };

// }, []);


// // ================= CAPTURE FRAME =================

// const captureFrame = async () => {
//   if (!videoRef.current || !canvasRef.current) return;

//   const video = videoRef.current;

//   if (video.readyState !== 4) return;

//   const canvas = canvasRef.current;

//   canvas.width = video.videoWidth;
//   canvas.height = video.videoHeight;

//   const ctx = canvas.getContext("2d");

//   ctx.drawImage(video, 0, 0);

//   const image = canvas.toDataURL("image/jpeg", 0.8);

//   try {
//     await axios.post(`${API_BASE}/api/emotion/detect`, {
//       userId: meeting.teacherId || "teacher",
//       name: teacherName,
//       role: "teacher",
//       meetingId,
//       image,
//       timestamp: Date.now(),
//     });

//     console.log("✅ Frame Sent");

//   } catch (err) {
//     console.error("Emotion API Error:", err);
//   }
// };


// // ================= AUTO OFF LISTENER =================
// useEffect(() => {
// const handleAutoOff = (data) => {
// if (data?.meetingId !== meetingId) return;


//   console.log("🔥 AUTO OFF RECEIVED");
//   setEmotionEnabled(false);
// };

// socket.on("emotion_off", handleAutoOff);

// return () => {
//   socket.off("emotion_off", handleAutoOff);
// };


// }, [meetingId]);

// // ================= LIVE STUDENT COUNT (IMPORTANT FIX) =================
// useEffect(() => {
// const handleJoin = (data) => {
// if (!data) return;
// if (data.meetingId === meetingId) {
// // backend can send joined count if you later extend
// // fallback safe increment logic
// setStudentCount((prev) => prev + 1);
// }
// };


// socket.on("joined_meeting", handleJoin);

// return () => socket.off("joined_meeting", handleJoin);


// }, [meetingId]);

// // ================= END MEETING =================
// const endMeeting = () => {
// socket.emit("meeting_ended", { meetingId });
// navigate("/teacher/dashboard");
// };

// if (!meetingId) return <div>Meeting ID missing</div>;

// return ( <div className="min-h-screen flex flex-col bg-[#f3f7ff]">
// {/* HEADER */} <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center"> <div> <h1 className="text-xl font-semibold">Teacher Meeting</h1> <p className="text-sm">Meeting ID: {meetingId}</p> <p className="text-xs">Students: {studentCount}</p> {/* ✅ DEBUG */} </div>


//     <button
//       onClick={endMeeting}
//       className="bg-red-500 px-4 py-2 rounded-lg flex items-center gap-2"
//     >
//       <PhoneOff size={16} />
//       End Meeting
//     </button>
//   </div>

//   {/* JITSI */}
//   <div className="flex-1 flex items-center justify-center p-4">
//     <div className="w-full h-[75vh] rounded-xl overflow-hidden bg-black">
//       {jwtLoading ? (
//         <div className="text-white text-center mt-10">Loading...</div>
//       ) : (
//         <JaaSMeeting
//           appId={JAAS_APP_ID}
//           roomName={`EAVC-${meetingId}`}
//           jwt={jitsiJwt}
//           getIFrameRef={(iframeRef) => {
//             iframeRef.style.height = "100%";
//             iframeRef.style.width = "100%";
//           }}
//         />
//       )}


//         <video
//   ref={videoRef}
//   autoPlay
//   playsInline
//   muted
//   style={{
//     position: "fixed",
//     width: "1px",
//     height: "1px",
//     opacity: 0,
//     pointerEvents: "none",
//   }}
// />

// <canvas
//   ref={canvasRef}
//   style={{ display: "none" }}
// />


//       {/* <EmotionDetector
//     meetingId={meetingId}
//     userId={meeting.teacherId || "teacher"}
//     name={teacherName}
//     role="teacher"
// /> */}
//     </div>
//   </div>

//   {/* CONTROLS */}
//   <div className="bg-white py-4 flex justify-center gap-10 items-center">
//     <button
//       onClick={toggleEmotion}
//       className={`px-5 py-3 rounded-full flex items-center gap-2 font-semibold ${
//         emotionEnabled
//           ? "bg-green-600 text-white"
//           : "bg-gray-300 text-black"
//       }`}
//     >
//       {emotionEnabled ? <ToggleRight /> : <ToggleLeft />}
//       {emotionEnabled ? "Emotion ON" : "Emotion OFF"}
//     </button>

//     <button
//       onClick={() => setShowAnalytics(true)}
//       className="p-4 bg-blue-600 text-white rounded-full"
//     >
//       <BarChart3 />
//     </button>
//   </div>

//   {/* MODAL */}
//   {showAnalytics && (
//     <div style={styles.overlay}>
//       <div style={styles.modal}>
//         <button
//           style={styles.closeBtn}
//           onClick={() => setShowAnalytics(false)}
//         >
//           ❌
//         </button>

//         <Analytics meetingId={meetingId} />
//       </div>
//     </div>
//   )}
// </div>


// );
// }

// const styles = {
// overlay: {
// position: "fixed",
// top: 0,
// left: 0,
// width: "100%",
// height: "100%",
// backgroundColor: "rgba(0,0,0,0.7)",
// display: "flex",
// justifyContent: "center",
// alignItems: "center",
// zIndex: 9999,
// },
// modal: {
// width: "85%",
// height: "85%",
// backgroundColor: "#fff",
// borderRadius: "12px",
// padding: "20px",
// overflow: "auto",
// },
// closeBtn: {
// float: "right",
// fontSize: "18px",
// cursor: "pointer",
// },
// };













// import EmotionDetector from "../../components/Emotion/EmotionDetector";
import { useEffect, useMemo, useState,useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { JaaSMeeting } from "@jitsi/react-sdk";
import { BarChart3, PhoneOff, ToggleLeft, ToggleRight,AlertTriangle } from "lucide-react";
import axios from "axios";
import { socket } from "../../socket";
import Analytics from "../Teacher/AnalyticsLive";


const API_BASE = "http://127.0.0.1:5001";
const JAAS_APP_ID =
"vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb";

export default function TeacherMeeting() {
const { id } = useParams();
const navigate = useNavigate();
const location = useLocation();

const meeting = useMemo(() => location.state?.meeting || {}, [location.state]);

const meetingId = useMemo(
() => (meeting?.meetingId || id || "").toString().trim(),
[meeting, id]
);

const teacherName = useMemo(
() => (meeting?.teacherName || "Teacher").toString().trim(),
[meeting]
);

const [emotionEnabled, setEmotionEnabled] = useState(false);
const [jitsiJwt, setJitsiJwt] = useState("");
const [jwtLoading, setJwtLoading] = useState(true);
const [showAnalytics, setShowAnalytics] = useState(false);
const [studentCount, setStudentCount] = useState(1); // ✅ FIX: dynamic count
const [teacherAlert, setTeacherAlert] = useState(null);
const teacher = JSON.parse(localStorage.getItem("user")) || {};

const teacherId =
  teacher?._id ||
  teacher?.id ||
  teacher?.teacherId ||
  teacher?.email;
// ================= FRAME CAPTURE =================

const videoRef = useRef(null);
const canvasRef = useRef(null);
const streamRef = useRef(null);
const intervalRef = useRef(null);

// ================= FETCH JITSI TOKEN =================
useEffect(() => {
const fetchToken = async () => {
try {
const res = await axios.get(
`${API_BASE}/api/jitsi/token/${meetingId}`,
{
params: { role: "teacher", name: teacherName },
}
);
setJitsiJwt(res.data?.token || "");
} catch (err) {
console.error("JWT error:", err);
} finally {
setJwtLoading(false);
}
};


if (meetingId) fetchToken();


}, [meetingId, teacherName]);


// ================= JOIN SOCKET =================

useEffect(() => {

  if (!meetingId) return;

  // socket.emit("join_meeting", {
  //   meetingId,
  //   userId: meeting.teacherId || "teacher",
  //   name: teacherName,
  //   role: "teacher",
  // });

   socket.emit("join_meeting", {
    meetingId,
    role: "teacher",
    teacherId: teacher?._id || teacher?.id,
    name: teacherName,
   });

  console.log("✅ Teacher Joined Socket");

  // return () => {

  //   socket.emit("leave_meeting", {
  //     meetingId,
  //     userId: meeting.teacherId || "teacher",
  //     name: teacherName,
  //   });


  return () => {
    socket.emit("leave_meeting", {
      meetingId,
      role: "teacher",
      teacherId: teacher?._id || teacher?.id,
    });

    console.log("❌ Teacher Left Socket");

  };

}, [meetingId, teacherName, meeting]);



// ================= START EMOTION =================
const startEmotion = () => {
if (!meetingId) return;


socket.emit("emotion_on", {
  meetingId,
  studentCount, // ✅ FIX: dynamic instead of 1
  ts: Date.now(),
});

setEmotionEnabled(true);


};

// ================= STOP EMOTION =================
const stopEmotion = () => {
if (!meetingId) return;


socket.emit("emotion_off", { meetingId });
setEmotionEnabled(false);


};

// ================= TOGGLE =================
// const toggleEmotion = () => {
// emotionEnabled ? stopEmotion() : startEmotion();
// };




const toggleEmotion = () => {

  if (!emotionEnabled) {

    intervalRef.current = setInterval(() => {
      captureFrame();
    }, 5000);

    startEmotion();

  } else {

    clearInterval(intervalRef.current);

    stopEmotion();

  }

};


// ================= START CAMERA =================

useEffect(() => {
  let mounted = true;

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: 640,
          height: 480,
        },
        audio: false,
      });

      if (!mounted) return;

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

    } catch (err) {
      console.error("Camera Error:", err);
    }
  };

  startCamera();

  return () => {
    mounted = false;

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

}, []);


// ================= CAPTURE FRAME =================

const captureFrame = async () => {
  if (!videoRef.current || !canvasRef.current) return;

  const video = videoRef.current;

  if (video.readyState !== 4) return;

  const canvas = canvasRef.current;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");

  ctx.drawImage(video, 0, 0);

  const image = canvas.toDataURL("image/jpeg", 0.8);

  try {
    await axios.post(`${API_BASE}/api/emotion/detect`, {
      userId:teacherId,
      name: teacherName,
      role: "teacher",
      meetingId,
      image,
      timestamp: Date.now(),
    });

    console.log("✅ Frame Sent");

  } catch (err) {
    console.error("Emotion API Error:", err);
  }
};


// ================= AUTO OFF LISTENER =================
useEffect(() => {
const handleAutoOff = (data) => {
if (data?.meetingId !== meetingId) return;


  console.log("🔥 AUTO OFF RECEIVED");
  setEmotionEnabled(false);
};

socket.on("emotion_off", handleAutoOff);

return () => {
  socket.off("emotion_off", handleAutoOff);
};


}, [meetingId]);

// ================= LIVE STUDENT COUNT (IMPORTANT FIX) =================
useEffect(() => {
const handleJoin = (data) => {
if (!data) return;
if (data.meetingId === meetingId) {
// backend can send joined count if you later extend
// fallback safe increment logic
setStudentCount((prev) => prev + 1);
}
};


socket.on("joined_meeting", handleJoin);

return () => socket.off("joined_meeting", handleJoin);


}, [meetingId]);






// ================= TEACHER ALERT =================

useEffect(() => {

  const handleTeacherAlert = (data) => {

    console.log("========== ALERT RECEIVED ==========");
    console.log("Teacher Alert :", data);

    setTeacherAlert(data);

  };

  socket.on("teacher_alert", handleTeacherAlert);

  return () => {

    socket.off("teacher_alert", handleTeacherAlert);

  };

}, []);

// ================= END MEETING =================
const endMeeting = async () => {
  console.log("🔥 END MEETING CLICKED");
  //  console.log("🔥 END MEETING CLICKED");
  console.log("Meeting ID =", meetingId);


  try {

    socket.emit("meeting_ended", { meetingId });

    const token = localStorage.getItem("token");

    await axios.post(
      `http://localhost:5001/api/analytics-history/end-meeting/${meetingId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    navigate("/teacher/analytics");

  } catch (error) {

    console.error(error);

    alert("Failed to generate analytics.");

  }
};
if (!meetingId) return <div>Meeting ID missing</div>;

return ( <div className="min-h-screen flex flex-col bg-[#f3f7ff]">
{/* HEADER */} <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center"> <div> <h1 className="text-xl font-semibold">Teacher Meeting</h1> <p className="text-sm">Meeting ID: {meetingId}</p> <p className="text-xs">Students: {studentCount}</p> {/* ✅ DEBUG */} </div>


    <button
      onClick={endMeeting}
      className="bg-red-500 px-4 py-2 rounded-lg flex items-center gap-2"
    >
      <PhoneOff size={16} />
      End Meeting
    </button>
  </div>

  {/* JITSI */}
  <div className="flex-1 flex items-center justify-center p-4">
    <div className="w-full h-[75vh] rounded-xl overflow-hidden bg-black">
      {jwtLoading ? (
        <div className="text-white text-center mt-10">Loading...</div>
      ) : (
        <JaaSMeeting
          appId={JAAS_APP_ID}
          roomName={`EAVC-${meetingId}`}
          jwt={jitsiJwt}
          getIFrameRef={(iframeRef) => {
            iframeRef.style.height = "100%";
            iframeRef.style.width = "100%";
          }}
        />
      )}


        <video
  ref={videoRef}
  autoPlay
  playsInline
  muted
  style={{
    position: "fixed",
    width: "1px",
    height: "1px",
    opacity: 0,
    pointerEvents: "none",
  }}
/>

<canvas
  ref={canvasRef}
  style={{ display: "none" }}
/>


      {/* <EmotionDetector
    meetingId={meetingId}
    userId={meeting.teacherId || "teacher"}
    name={teacherName}
    role="teacher"
/> */}
    </div>
  </div>

  {/* CONTROLS */}
  <div className="bg-white py-4 flex justify-center gap-10 items-center">
    <button
      onClick={toggleEmotion}
      className={`px-5 py-3 rounded-full flex items-center gap-2 font-semibold ${
        emotionEnabled
          ? "bg-green-600 text-white"
          : "bg-gray-300 text-black"
      }`}
    >
      {emotionEnabled ? <ToggleRight /> : <ToggleLeft />}
      {emotionEnabled ? "Emotion ON" : "Emotion OFF"}
    </button>

    <button
      onClick={() => setShowAnalytics(true)}
      className="p-4 bg-blue-600 text-white rounded-full"
    >
      <BarChart3 />
    </button>
  </div>

  {/* MODAL */}
  {showAnalytics && (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button
          style={styles.closeBtn}
          onClick={() => setShowAnalytics(false)}
        >
          ❌
        </button>

        <Analytics meetingId={meetingId} />
      </div>
    </div>
  )}


{teacherAlert && (

<div style={styles.alertOverlay}>

  <div style={styles.alertBox}>

    <AlertTriangle
      size={60}
      color="#ef4444"
    />

    <h2 style={{ marginTop: 15 }}>
      Student Needs Attention
    </h2>

    {/* <h3 style={{ marginTop: 10 }}>
      {teacherAlert.studentName}
    </h3> */}


      <p style={{ marginTop: 10 }}>
  <strong>Student Name:</strong> {teacherAlert.studentName}
</p>

<p style={{ marginTop: 10 }}>
  <strong>Current Emotion:</strong> {teacherAlert.emotion}
</p>

    

    <button
      style={styles.alertButton}
      onClick={() => setTeacherAlert(null)}
    >
      OK
    </button>

  </div>

</div>

)}

</div>
);

}

const styles = {
overlay: {
position: "fixed",
top: 0,
left: 0,
width: "100%",
height: "100%",
backgroundColor: "rgba(0,0,0,0.7)",
display: "flex",
justifyContent: "center",
alignItems: "center",
zIndex: 9999,
},
modal: {
width: "85%",
height: "85%",
backgroundColor: "#fff",
borderRadius: "12px",
padding: "20px",
overflow: "auto",
},
closeBtn: {
float: "right",
fontSize: "18px",
cursor: "pointer",
},


alertOverlay: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 10000,
},

alertBox: {
  background: "#fff",
  width: 420,
  padding: 30,
  borderRadius: 15,
  textAlign: "center",
},

alertButton: {
  marginTop: 20,
  padding: "10px 25px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
},


};


