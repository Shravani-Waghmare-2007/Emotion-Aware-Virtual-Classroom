// import { Mic, Video, MessageCircle, Monitor, User } from "lucide-react";

// const BottomControls = () => {
//   return (
//     <div className="h-20 bg-gray-900 flex justify-center items-center gap-8 border-t border-gray-700">

//       <button className="bg-gray-800 hover:bg-gray-700 transition p-3 rounded-full text-white">
//         <Mic size={20} />
//       </button>

//       <button className="bg-gray-800 hover:bg-gray-700 transition p-3 rounded-full text-white">
//         <Video size={20} />
//       </button>

//       <button className="bg-gray-800 hover:bg-gray-700 transition p-3 rounded-full text-white">
//         <MessageCircle size={20} />
//       </button>

//       <button className="bg-gray-800 hover:bg-gray-700 transition p-3 rounded-full text-white">
//         <Monitor size={20} />
//       </button>

//       <button className="bg-gray-800 hover:bg-gray-700 transition p-3 rounded-full text-white">
//         <User size={20} />
//       </button>

//     </div>
//   );
// };

// export default BottomControls;




import { Mic, MicOff, Video, MessageCircle, Monitor, Users } from "lucide-react";
import { useState } from "react";

const BottomControls = () => {
  const [micOn, setMicOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {/* CHAT DRAWER */}
      {chatOpen && (
        <div className="fixed right-0 top-0 h-full w-80 bg-gray-900 shadow-2xl p-4 text-white z-50">
          <h3 className="font-semibold mb-4">Live Chat</h3>
          <div className="text-sm text-gray-400">No messages yet...</div>
          <button
            onClick={() => setChatOpen(false)}
            className="mt-4 bg-red-500 px-3 py-1 rounded"
          >
            Close
          </button>
        </div>
      )}

      <div className="h-20 bg-gray-900 flex justify-center items-center gap-8 border-t border-gray-700">

        {/* MIC */}
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-3 rounded-full transition ${
            micOn ? "bg-gray-800 hover:bg-gray-700 text-white" : "bg-red-600 text-white"
          }`}
        >
          {micOn ? <Mic size={20} /> : <MicOff size={20} />}
        </button>

        {/* CAMERA (ALWAYS ON) */}
        <button
          className="p-3 rounded-full bg-gray-800 text-white cursor-not-allowed"
        >
          <Video size={20} />
        </button>

        {/* SCREEN SHARE */}
        <button
          onClick={() => setScreenShare(!screenShare)}
          className={`p-3 rounded-full transition ${
            screenShare ? "bg-green-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-white"
          }`}
        >
          <Monitor size={20} />
        </button>

        {/* PARTICIPANTS */}
        <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full text-white relative">
          <Users size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs px-1 rounded-full">
            12
          </span>
        </button>

        {/* CHAT */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full text-white"
        >
          <MessageCircle size={20} />
        </button>

      </div>
    </>
  );
};

export default BottomControls;
