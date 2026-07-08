// import {
//   useEffect,useMemo,useState,useRef,} from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { JaaSMeeting } from "@jitsi/react-sdk";
// import { PhoneOff } from "lucide-react";
// import axios from "axios";
// import { socket } from "../../socket";


// const API_BASE = "http://127.0.0.1:5001";

// const JAAS_APP_ID =
//   "vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb";

// export default function StudentMeeting() {
//   const { id } = useParams();

//   const navigate = useNavigate();

//   const location = useLocation();

//   const meeting = useMemo(
//     () => location.state?.meeting || {},
//     [location.state]
//   );

//   const meetingId = useMemo(
//     () => (meeting?.meetingId || id || "").toString().trim(),
//     [meeting, id]
//   );

//   const student = JSON.parse(localStorage.getItem("user")) || {};
 
//   const studentName = useMemo(
//     () => (student?.name || "Student").toString().trim(),
//     [student]
//   );

//    const studentId =
//   student?._id ||
//   student?.id ||
//   student?.studentId ||
//   student?.email;

//   // ================= FRAME CAPTURE =================

// const videoRef = useRef(null);
// const canvasRef = useRef(null);
// const streamRef = useRef(null);
// const intervalRef = useRef(null);

//   const [jitsiJwt, setJitsiJwt] = useState("");

//   const [jwtLoading, setJwtLoading] = useState(true);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
 

//   // ================= FETCH STUDENT JWT =================

//   useEffect(() => {
//     const fetchToken = async () => {
//       try {
//         const res = await axios.get(
//           `${API_BASE}/api/jitsi/token/${meetingId}`,
//           {
//             params: {
//               role: "student",
//               name: studentName,
//             },
//           }
//         );

//         setJitsiJwt(res.data?.token || "");
//       } catch (err) {
//         console.error("JWT Error :", err);
//       } finally {
//         setJwtLoading(false);
//       }
//     };

//     if (meetingId) {
//       fetchToken();
//     }
//   }, [meetingId, studentName]);

//   // ================= JOIN SOCKET =================

//   useEffect(() => {
//   if (!meetingId) return;

//   // Student Join
//   socket.emit("join_meeting", {
//     meetingId,
//     name: studentName,
//     role: "student",
//   });

//   // Cleanup
//   return () => {

//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }

//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop());
//     }

//     socket.emit("leave_meeting", {
//       meetingId,
//       name: studentName,
//     });

//   };

// }, [meetingId, studentName]);



// // ================= EMOTION SOCKET =================

// useEffect(() => {

//   const handleEmotionOn = (data) => {

//     if (data.meetingId !== meetingId) return;

//     console.log("🟢 Emotion ON");
//     setEmotionEnabled(true);

//     captureFrame();   // <-- he add kar

//     if (!intervalRef.current) {
//         intervalRef.current = setInterval(() => {
//             captureFrame();
//         }, 5000);
//     }
// };

//   const handleEmotionOff = (data) => {

//     if (data.meetingId !== meetingId) return;

//     console.log("🔴 Emotion OFF");

//     setEmotionEnabled(false);

//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }

//   };

//   socket.on("emotion_on", handleEmotionOn);
//   socket.on("emotion_off", handleEmotionOff);

//   return () => {
//     socket.off("emotion_on", handleEmotionOn);
//     socket.off("emotion_off", handleEmotionOff);
//   };

// }, [meetingId]);


// // ================= START CAMERA =================

// useEffect(() => {

//   let mounted = true;

//   const startCamera = async () => {

//     try {

//        console.log("🎥 Starting Camera...");

//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: {
//           facingMode: "user",
//           width: 640,
//           height: 480,
//         },
//         audio: false,
//       });

//       console.log("✅ Stream Received:", stream);

//       if (!mounted) return;

//       streamRef.current = stream;

//       console.log("videoRef =", videoRef.current);

//       if (videoRef.current) {
//         console.log("✅ Video Ref Found");

//         videoRef.current.srcObject = stream;
//         await videoRef.current.play();
//         console.log("▶ Video Started");
//         console.log(
//           "Ready:",
//           videoRef.current.readyState,
//           "Width:",
//           videoRef.current.videoWidth,
//           "Height:",
//           videoRef.current.videoHeight
//         );
//       }

//       else {

//         console.log("❌ videoRef.current is NULL");

//       }


//     } catch (err) {
//       console.error("Camera Error :", err);
//     }

//   };

//   startCamera();

//   return () => {

//     mounted = false;

//     if (streamRef.current) {
//       streamRef.current
//         .getTracks()
//         .forEach(track => track.stop());
//     }

//   };

// }, []);


// // ================= CAPTURE FRAME =================

// const captureFrame = async () => {

//   console.log(videoRef.current);
// console.log(videoRef.current?.readyState);

//   console.log("📷 Student captureFrame called");

//   if (!videoRef.current || !canvasRef.current) return;

//   const video = videoRef.current;
//   const canvas = canvasRef.current;

//   console.log(video);
//   console.log(canvas);

//   console.log(
//     "Ready:", video.readyState,
//     "Width:", video.videoWidth,
//     "Height:", video.videoHeight
//   );

//   if (video.readyState !== 4) {
//     console.log("❌ Video not ready");
//     return;
//   }

//   canvas.width = video.videoWidth;
//   canvas.height = video.videoHeight;

//   const ctx = canvas.getContext("2d");
//   ctx.drawImage(video, 0, 0);

//   const image = canvas.toDataURL("image/jpeg", 0.8);

//   console.log(image.substring(0, 50));

//   try {

//     const res = await axios.post(`${API_BASE}/api/emotion/detect`, {
//       userId: studentId,
//       name: studentName,
//       role: "student",
//       meetingId,
//       image,
//       timestamp: Date.now(),
//     });

//     console.log("✅ Student Frame Sent");
//     console.log(res.data);

//   } catch (err) {
//     console.error(err);
//   }
// };





//   const leaveMeeting = () => {

//   if (intervalRef.current) {
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//   }

//   if (streamRef.current) {
//     streamRef.current.getTracks().forEach(track => track.stop());
//   }

//   socket.emit("leave_meeting", {
//     meetingId,
//     name: studentName,
//   });

//   navigate("/student/dashboard");
// };
//   if (!meetingId) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         Meeting ID Missing
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-[#202124]">

//       {/* ================= HEADER ================= */}

//       <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">

//         <div>
//           <h1 className="text-xl font-semibold">
//             Student Meeting
//           </h1>

//           <p className="text-sm">
//             Meeting ID : {meetingId}
//           </p>

//           <p className="text-xs">
//             Welcome, {studentName}
//           </p>
//         </div>

//         <button
//           onClick={leaveMeeting}
//           className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2"
//         >
//           <PhoneOff size={18} />
//           Leave Meeting
//         </button>

//       </div>

//       {/* ================= JITSI ================= */}

//       <div className="flex-1 p-4">

//         <div className="w-full h-[80vh] rounded-xl overflow-hidden bg-black">

// {jwtLoading ? (

//   <div className="flex justify-center items-center h-full text-white text-lg">
//     Joining Meeting...
//   </div>

// ) : (

//   <JaaSMeeting
//     appId={JAAS_APP_ID}
//     roomName={`EAVC-${meetingId}`}
//     jwt={jitsiJwt}
//     configOverwrite={{
//       startWithAudioMuted: false,
//       startWithVideoMuted: false,
//       prejoinPageEnabled: false,
//       disableDeepLinking: true,
//       constraints: {
//         video: {
//           height: {
//             ideal: 720,
//             max: 720,
//             min: 240,
//           },
//         },
//       },
//     }}
//     interfaceConfigOverwrite={{
//       TOOLBAR_BUTTONS: [
//         "microphone",
//         "desktop",
//         "chat",
//         "participants-pane",
//         "tileview",
//         "hangup",
//         "settings",
//       ],
//     }}
//     getIFrameRef={(iframeRef) => {
//       iframeRef.style.height = "100%";
//       iframeRef.style.width = "100%";
//       iframeRef.style.border = "0";
//     }}
//   />

// )}

// {/* Always Render */}
// <video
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
//         </div>

//       </div>

//     </div>
//   );
// }









import {
  useEffect,useMemo,useState,useRef,} from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { JaaSMeeting } from "@jitsi/react-sdk";
import { PhoneOff,AlertTriangle, } from "lucide-react";
import axios from "axios";
import { socket } from "../../socket";


const API_BASE = "http://127.0.0.1:5001";

const JAAS_APP_ID =
  "vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb";

export default function StudentMeeting() {
  const { id } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const meeting = useMemo(
    () => location.state?.meeting || {},
    [location.state]
  );

  const meetingId = useMemo(
    () => (meeting?.meetingId || id || "").toString().trim(),
    [meeting, id]
  );

  const student = JSON.parse(localStorage.getItem("user")) || {};
 
  const studentName = useMemo(
    () => (student?.name || "Student").toString().trim(),
    [student]
  );

   const studentId =
  student?._id ||
  student?.id ||
  student?.studentId ||
  student?.email;

  // ================= FRAME CAPTURE =================

const videoRef = useRef(null);
const canvasRef = useRef(null);
const streamRef = useRef(null);
const intervalRef = useRef(null);

  const [jitsiJwt, setJitsiJwt] = useState("");

  const [jwtLoading, setJwtLoading] = useState(true);
  const [emotionEnabled, setEmotionEnabled] = useState(false);
  const [studentAlert, setStudentAlert] = useState(null);

  // ================= FETCH STUDENT JWT =================

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const res = await axios.get(
          `${API_BASE}/api/jitsi/token/${meetingId}`,
          {
            params: {
              role: "student",
              name: studentName,
            },
          }
        );

        setJitsiJwt(res.data?.token || "");
      } catch (err) {
        console.error("JWT Error :", err);
      } finally {
        setJwtLoading(false);
      }
    };

    if (meetingId) {
      fetchToken();
    }
  }, [meetingId, studentName]);

  // ================= JOIN SOCKET =================

  useEffect(() => {
  if (!meetingId) return;

  // Student Join
  socket.emit("join_meeting", {
  meetingId,
  userId: studentId,
  name: studentName,
  role: "student",
});


const markAttendance = async () => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5001/api/attendance/mark",
      {
        meetingId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ Attendance Marked");
  } catch (error) {
    console.error("Attendance Error:", error);
  }
};

markAttendance();


  // Cleanup
  return () => {

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }

    socket.emit("leave_meeting", {
  meetingId,
  userId: studentId,
  name: studentName,
});

  };

}, [meetingId, studentName,studentId]);



// ================= EMOTION SOCKET =================

useEffect(() => {

  const handleEmotionOn = (data) => {

    if (data.meetingId !== meetingId) return;

    console.log("🟢 Emotion ON");
    setEmotionEnabled(true);

    captureFrame();   // <-- he add kar

    if (!intervalRef.current) {
        intervalRef.current = setInterval(() => {
            captureFrame();
        }, 5000);
    }
};

  const handleEmotionOff = (data) => {

    if (data.meetingId !== meetingId) return;

    console.log("🔴 Emotion OFF");

    setEmotionEnabled(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

  };

  socket.on("emotion_on", handleEmotionOn);
  socket.on("emotion_off", handleEmotionOff);

  return () => {
    socket.off("emotion_on", handleEmotionOn);
    socket.off("emotion_off", handleEmotionOff);
  };

}, [meetingId]);


// ================= STUDENT ALERT =================

useEffect(() => {

  const handleStudentAlert = (data) => {

    if (data.meetingId !== meetingId) return;

    if (data.userId !== studentId) return;

    console.log("⚠ Student Alert:", data);

    setStudentAlert(data);

  };

  socket.on("student_alert", handleStudentAlert);

  return () => {

    socket.off("student_alert", handleStudentAlert);

  };

}, [meetingId, studentId]);













// ================= START CAMERA =================

useEffect(() => {

  let mounted = true;

  const startCamera = async () => {

    try {

       console.log("🎥 Starting Camera...");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: 640,
          height: 480,
        },
        audio: false,
      });

      console.log("✅ Stream Received:", stream);

      if (!mounted) return;

      streamRef.current = stream;

      console.log("videoRef =", videoRef.current);

      if (videoRef.current) {
        console.log("✅ Video Ref Found");

        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        console.log("▶ Video Started");
        console.log(
          "Ready:",
          videoRef.current.readyState,
          "Width:",
          videoRef.current.videoWidth,
          "Height:",
          videoRef.current.videoHeight
        );
      }

      else {

        console.log("❌ videoRef.current is NULL");

      }


    } catch (err) {
      console.error("Camera Error :", err);
    }

  };

  startCamera();

  return () => {

    mounted = false;

    if (streamRef.current) {
      streamRef.current
        .getTracks()
        .forEach(track => track.stop());
    }

  };

}, []);


// ================= CAPTURE FRAME =================

const captureFrame = async () => {

  console.log(videoRef.current);
console.log(videoRef.current?.readyState);

  console.log("📷 Student captureFrame called");

  if (!videoRef.current || !canvasRef.current) return;

  const video = videoRef.current;
  const canvas = canvasRef.current;

  console.log(video);
  console.log(canvas);

  console.log(
    "Ready:", video.readyState,
    "Width:", video.videoWidth,
    "Height:", video.videoHeight
  );

  if (video.readyState !== 4) {
    console.log("❌ Video not ready");
    return;
  }

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);

  const image = canvas.toDataURL("image/jpeg", 0.8);

  console.log(image.substring(0, 50));

  try {

    const res = await axios.post(`${API_BASE}/api/emotion/detect`, {
      userId: studentId,
      name: studentName,
      role: "student",
      meetingId,
      image,
      timestamp: Date.now(),
    });

    console.log("✅ Student Frame Sent");
    console.log(res.data);

  } catch (err) {
    console.error(err);
  }
};





  const leaveMeeting = () => {

  if (intervalRef.current) {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  if (streamRef.current) {
    streamRef.current.getTracks().forEach(track => track.stop());
  }

  socket.emit("leave_meeting", {
    meetingId,
    userId: studentId,
    name: studentName,
  });

  socket.disconnect();
  navigate("/student/dashboard");
};
  if (!meetingId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Meeting ID Missing
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#202124]">

      {/* ================= HEADER ================= */}

      <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">

        <div>
          <h1 className="text-xl font-semibold">
            Student Meeting
          </h1>

          <p className="text-sm">
            Meeting ID : {meetingId}
          </p>

          <p className="text-xs">
            Welcome, {studentName}
          </p>
        </div>

        <button
          onClick={leaveMeeting}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <PhoneOff size={18} />
          Leave Meeting
        </button>

      </div>

      {/* ================= JITSI ================= */}

      <div className="flex-1 p-4">

        <div className="w-full h-[80vh] rounded-xl overflow-hidden bg-black">

{jwtLoading ? (

  <div className="flex justify-center items-center h-full text-white text-lg">
    Joining Meeting...
  </div>

) : (

  <JaaSMeeting
    appId={JAAS_APP_ID}
    roomName={`EAVC-${meetingId}`}
    jwt={jitsiJwt}
    configOverwrite={{
      startWithAudioMuted: false,
      startWithVideoMuted: false,
      prejoinPageEnabled: false,
      disableDeepLinking: true,
      constraints: {
        video: {
          height: {
            ideal: 720,
            max: 720,
            min: 240,
          },
        },
      },
    }}
    interfaceConfigOverwrite={{
      TOOLBAR_BUTTONS: [
        "microphone",
        "desktop",
        "chat",
        "participants-pane",
        "tileview",
        "hangup",
        "settings",
      ],
    }}
    getIFrameRef={(iframeRef) => {
      iframeRef.style.height = "100%";
      iframeRef.style.width = "100%";
      iframeRef.style.border = "0";
    }}
  />

)}

{/* Always Render */}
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
        </div>

      </div>

{studentAlert && (

<div
  style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  }}
>

  <div
    style={{
      width: 420,
      background: "#fff",
      borderRadius: 16,
      padding: 30,
      textAlign: "center",
    }}
  >

    <AlertTriangle
      size={60}
      color="#ef4444"
    />

    <h2
      style={{
        marginTop: 15,
      }}
    >
      Attention
    </h2>

    <p
      style={{
        marginTop: 15,
        fontSize: 18,
      }}
    >
      {studentAlert.message}
    </p>

    <button
      onClick={() => setStudentAlert(null)}
      style={{
        marginTop: 20,
        background: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        padding: "12px 24px",
        cursor: "pointer",
      }}
    >
      OK
    </button>

  </div>

</div>

)}









    </div>
  );
}