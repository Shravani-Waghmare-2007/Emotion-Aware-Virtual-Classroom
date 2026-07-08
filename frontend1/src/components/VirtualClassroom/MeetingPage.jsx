import { useState, useEffect } from "react";
import ClassroomHeader from "./ClassroomHeader";
import VideoSection from "./VideoSection";
import BottomControls from "./BottomControls";

const MeetingPage = ({ meeting }) => {
  const [seconds, setSeconds] = useState(0);
  const [cameraOn, setCameraOn] = useState(true);

  // Timer logic
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-black flex flex-col">

      <ClassroomHeader
        meeting={meeting}
        seconds={seconds}
        participantCount={12}
      />

      <VideoSection cameraOn={cameraOn} />

      <BottomControls setCameraOn={setCameraOn} />

    </div>
  );
};

export default MeetingPage;
