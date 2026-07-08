
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import api from "../../api/axios";
import {
  ArrowLeft,
  Send,
  User,
} from "lucide-react";
import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentChat() {
  const navigate = useNavigate();
    const messagesEndRef = useRef(null);
    
  const student =
    JSON.parse(localStorage.getItem("user")) || {
      name: "Student",
    };

    const [messages, setMessages] = useState([]);
const [text, setText] = useState("");

    useEffect(() => {
  fetchMessages();
}, []);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

const fetchMessages = async () => {
  try {
    const user =
      JSON.parse(localStorage.getItem("user")) || {};

    const batch = user.batch || "ALL";

    const res = await api.get(`/class-chat/${batch}`);
    setMessages(res.data);
  } catch (err) {
    console.log(err);
  }
};


const sendMessage = async () => {
  if (!text.trim()) return;

  try {
    const user =
      JSON.parse(localStorage.getItem("user")) || {};

    await api.post("/class-chat/send", {
      batch: user.batch,
      sender: user.name,
      senderRole: "student",
      message: text,
    });

    setText("");

    fetchMessages();

    setTimeout(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, 100);

  } catch (err) {
    console.log(err);
  }
};

  

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col pb-24">

      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow">

        <div className="flex items-center px-5 py-5">

          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={28} />
          </button>

          <div className="ml-4">

            <h1 className="text-2xl font-semibold">
              Class Chat
            </h1>

            <p className="text-sm text-indigo-100">
              Welcome, {student.name}
            </p>

          </div>

        </div>

      </header>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">

        {messages.map((msg) => {
  const isStudent = msg.senderRole === "student";

  return (
    <div
      key={msg._id || msg.id}
      className={`flex ${isStudent ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-md ${
          isStudent
            ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-sm"
            : "bg-white text-gray-900 rounded-bl-sm border"
        }`}
      >
        {/* Sender Name */}

        <p
          className={`text-xs font-semibold mb-1 ${
            isStudent ? "text-blue-100" : "text-indigo-600"
          }`}
        >
          {msg.sender}
        </p>

        {/* Message */}

        <p className="text-[15px] break-words">
          {msg.message}
        </p>

        {/* Time */}

        <div
          className={`text-[11px] mt-2 text-right ${
            isStudent
              ? "text-blue-100"
              : "text-gray-500"
          }`}
        >
          {msg.createdAt &&
            new Date(msg.createdAt).toLocaleTimeString(
              "en-IN",
              {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              }
            )}
        </div>
      </div>
    </div>
  );
})}

        <div ref={messagesEndRef}></div>

      </div>

      

      {/* Message Box */}

<div className="bg-white border-t p-4">
  <div className="flex items-center gap-3">

    <input
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Type your message..."
      className="flex-1 rounded-full border px-5 py-3 outline-none focus:ring-2 focus:ring-purple-500"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          sendMessage();
        }
      }}
    />

    <button
      onClick={sendMessage}
      className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500  hover:bg-blue-700 flex items-center justify-center text-white"
    >
      <Send size={20} />
    </button>

  </div>
</div>

      <StudentBottomBar />

    </div>
  );
}














