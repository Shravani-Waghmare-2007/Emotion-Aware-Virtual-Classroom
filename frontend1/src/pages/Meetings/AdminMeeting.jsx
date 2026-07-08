import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { JaaSMeeting } from "@jitsi/react-sdk";
import {
  Smile,
  BarChart3,
  PhoneOff,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import axios from "axios";
import { socket } from "../../socket";

const API_BASE = "http://127.0.0.1:5001";
const JAAS_APP_ID = "vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb";

export default function AdminMeeting() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const meeting = location.state?.meeting || {};

  const classStartedRef = useRef(false);
  const joinedMeetingRef = useRef(false);
  const endingRef = useRef(false);
  const unmountedRef = useRef(false);

  const meetingId = useMemo(() => {
    return (meeting?.meetingId || id || "").toString().trim();
  }, [meeting, id]);

  const meetingBatch = useMemo(() => {
    return (meeting?.batch || meeting?.standard || "ALL").toString().trim();
  }, [meeting]);

  const teacherName = useMemo(() => {
    return (meeting?.teacherName || meeting?.createdByName || "Teacher")
      .toString()
      .trim();
  }, [meeting]);

  const [emotionResult, setEmotionResult] = useState("");
  const [emotionEnabled, setEmotionEnabled] = useState(false);
  const [socketStatus, setSocketStatus] = useState("connecting...");
  const [jitsiJwt, setJitsiJwt] = useState("");
  const [jwtLoading, setJwtLoading] = useState(true);
  const [endingMeeting, setEndingMeeting] = useState(false);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
    };
  }, []);

  useEffect(() => {
    if (!meetingId) {
      setJwtLoading(false);
      setJitsiJwt("");
      return;
    }

    const fetchJitsiJwt = async () => {
      try {
        setJwtLoading(true);

        const res = await axios.get(
          `${API_BASE}/api/jitsi/token/${meetingId}`,
          {
            params: {
              role: "admin",
              name: "Admin",
            },
          }
        );

        if (!unmountedRef.current) {
          setJitsiJwt(res.data?.token || "");
        }
      } catch (error) {
        console.error("Failed to fetch Jitsi JWT:", error);
        if (!unmountedRef.current) {
          setJitsiJwt("");
        }
      } finally {
        if (!unmountedRef.current) {
          setJwtLoading(false);
        }
      }
    };

    fetchJitsiJwt();
  }, [meetingId]);

  useEffect(() => {
    if (!meetingId) return;

    const emitClassStarted = () => {
      if (classStartedRef.current) return;

      socket.emit("class_started", {
        meetingId,
        batch: meetingBatch || "ALL",
        teacherName,
        ts: Date.now(),
      });

      classStartedRef.current = true;
    };

    const onConnect = () => {
      setSocketStatus(`connected:${socket.id || ""}`);

      if (!joinedMeetingRef.current) {
        socket.emit("join_meeting", { meetingId });
        joinedMeetingRef.current = true;
      }
    };

    const onDisconnect = () => {
      setSocketStatus("disconnected");
      joinedMeetingRef.current = false;
    };

    const onConnectError = (e) => {
      setSocketStatus(`connect_error:${String(e)}`);
    };

    const onJoinedMeeting = () => {
      emitClassStarted();
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);
    socket.on("joined_meeting", onJoinedMeeting);

    if (socket.connected) {
      onConnect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
      socket.off("joined_meeting", onJoinedMeeting);

      if (!endingRef.current) {
        try {
          socket.emit("leave_meeting", { meetingId });
        } catch (error) {
          console.error("leave_meeting emit failed:", error);
        }
      }
    };
  }, [meetingId, meetingBatch, teacherName]);

  const toggleEmotion = () => {
    if (!meetingId) return;

    const next = !emotionEnabled;
    setEmotionEnabled(next);

    socket.emit(next ? "emotion_on" : "emotion_off", {
      meetingId,
      ts: Date.now(),
    });
  };

  const endMeeting = async () => {
    if (!meetingId || endingMeeting) return;

    try {
      endingRef.current = true;
      setEndingMeeting(true);

      if (emotionEnabled) {
        socket.emit("emotion_off", {
          meetingId,
          ts: Date.now(),
        });
      }

      socket.emit("meeting_ended", {
        meetingId,
        ts: Date.now(),
      });

      socket.emit("leave_meeting", { meetingId });

      navigate("/admin/manage-class");
    } catch (error) {
      console.error("End meeting failed:", error);
    } finally {
      setEndingMeeting(false);
    }
  };

  const handleEmotionDetect = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      const video = document.createElement("video");
      video.srcObject = stream;
      video.muted = true;
      await video.play();

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context not available");

      ctx.drawImage(video, 0, 0);

      const imageData = canvas.toDataURL("image/jpeg");
      stream.getTracks().forEach((track) => track.stop());

      const response = await axios.post(
        `${API_BASE}/api/emotion/detect`,
        {
          image: imageData,
          meetingId,
          studentId: "teacher-preview",
          timestamp: Date.now(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setEmotionResult(response.data?.emotion || "");
    } catch (error) {
      console.error("Emotion detection error:", error);
      setEmotionResult("Error");
    }
  };

  if (!meetingId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="font-semibold text-red-600">Meeting ID missing</p>
          <button
            onClick={() => navigate("/admin/manage-class")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f7ff]">
      <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold">
            Virtual Classroom
          </h1>
          <p className="text-sm opacity-90">Meeting ID: {meetingId}</p>
          <p className="text-xs opacity-80">Socket: {socketStatus}</p>
          <p className="text-xs opacity-80">
            JWT: {jwtLoading ? "loading..." : jitsiJwt ? "ready" : "missing"}
          </p>
        </div>

        <button
          onClick={endMeeting}
          disabled={endingMeeting}
          className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-70"
        >
          <PhoneOff size={16} />
          {endingMeeting ? "Ending..." : "End Meeting"}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-6">
        <div className="w-full h-[60vh] md:h-[75vh] lg:h-[80vh] rounded-xl overflow-hidden shadow-xl bg-black">
          {jwtLoading ? (
            <div className="w-full h-full flex items-center justify-center text-white text-lg">
              Loading Jitsi token...
            </div>
          ) : !jitsiJwt ? (
            <div className="w-full h-full flex items-center justify-center text-red-400 text-lg">
              Failed to load moderator token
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
              }}
              interfaceConfigOverwrite={{
                SHOW_JITSI_WATERMARK: false,
                SHOW_WATERMARK_FOR_GUESTS: false,
              }}
              getIFrameRef={(iframeRef) => {
                iframeRef.style.height = "100%";
                iframeRef.style.width = "100%";
                iframeRef.allow =
                  "camera; microphone; fullscreen; display-capture; autoplay";
              }}
            />
          )}
        </div>

        {emotionResult && (
          <div className="mt-4 px-6 py-3 bg-white shadow rounded-lg text-lg font-medium text-blue-600">
            Detected Emotion: {emotionResult}
          </div>
        )}
      </div>

      <div className="bg-white py-4 shadow-inner">
        <div className="flex justify-center items-center gap-10">
          <button
            onClick={handleEmotionDetect}
            className="p-4 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
            title="Detect Emotion"
          >
            <Smile size={22} />
          </button>

          <button
            onClick={toggleEmotion}
            className={`px-5 py-3 rounded-full flex items-center gap-2 font-semibold transition ${
              emotionEnabled
                ? "bg-green-600 text-white"
                : "bg-gray-300 text-gray-800"
            }`}
            title="Toggle Emotion Detection"
          >
            {emotionEnabled ? (
              <ToggleRight size={22} />
            ) : (
              <ToggleLeft size={22} />
            )}
            {emotionEnabled ? "Emotion ON" : "Emotion OFF"}
          </button>

          <button
            onClick={() =>
              navigate(`/admin/analytics/${meetingId}`, {
                state: { meeting },
              })
            }
            className="p-4 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
            title="Analytics"
          >
            <BarChart3 size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}