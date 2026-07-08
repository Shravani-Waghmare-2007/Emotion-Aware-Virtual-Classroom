import React, { useEffect, useState, useRef } from "react";
import {
  Home,
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  Menu,
  Bell,
  Search,
  Send,
  MoreVertical,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ClassChat() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  const currentUserId = "teacher123";

  const [activeTab, setActiveTab] = useState("chat");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [materials, setMaterials] = useState([]);
  // const [title, setTitle] = useState("");
  // const [file, setFile] = useState(null);

  const [subject, setSubject] = useState("");
const [topic, setTopic] = useState("");
const [batch, setBatch] = useState("ALL");
const [file, setFile] = useState(null);

  const [menuOpenId, setMenuOpenId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const formatTime = (isoTime) => {
    if (!isoTime) return "";
    const date = new Date(isoTime + "Z");
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ================= FETCH CHAT =================
  const fetchMessages = async () => {
    const res = await axios.get(
      "http://localhost:5001/api/class-chat/all"
    );
    setMessages(res.data);
  };

  useEffect(() => {
    if (activeTab === "chat") {
      fetchMessages();
      const interval = setInterval(fetchMessages, 2000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ================= SEND =================
  const sendMessage = async () => {
    if (!message.trim()) return;

    await axios.post(
      "http://localhost:5001/api/class-chat/send",
      {
        sender_id: currentUserId,
        sender_role: "teacher",
        message: message,
      }
    );

    setMessage("");
    fetchMessages();
  };

  // ================= EDIT =================
  const saveEdit = async (id) => {
    await axios.put(
      `http://localhost:5001/api/class-chat/edit/${id}`,
      { message: editText }
    );
    setEditId(null);
    fetchMessages();
  };

  // ================= DELETE =================
  const deleteMessage = async (id) => {
    await axios.delete(
      `http://localhost:5001/api/class-chat/delete/${id}`
    );
    fetchMessages();
  };

  // ================= FETCH MATERIAL =================
  const fetchMaterials = async () => {
    const res = await axios.get(
      "http://localhost:5001/api/materials/all"
    );
    setMaterials(res.data);
  };

  useEffect(() => {
    if (activeTab === "material") {
      fetchMaterials();
    }
  }, [activeTab]);

 const uploadMaterial = async () => {

  if (!subject || !topic || !batch || !file) {
    alert("Please fill all fields");
    return;
  }

  try {

    const user =
      JSON.parse(localStorage.getItem("user")) || {};

    const formData = new FormData();

    formData.append("subject", subject);
    formData.append("topic", topic);
    formData.append("batch", batch);
    formData.append("teacherName", user.name);
    formData.append("file", file);

    await axios.post(
      "http://localhost:5001/api/materials/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Material Uploaded Successfully");

    setSubject("");
    setTopic("");
    setBatch("ALL");
    setFile(null);

    fetchMaterials();

  } catch (err) {

    console.log(err);

    alert("Upload Failed");

  }

};

  const bottomNav = [
    { icon: Home, label: "Home", route: "/teacher" },
    { icon: Users, label: "Students", route: "/teacher/students" },
    { icon: MessageSquare, label: "Chat", route: "/teacher/chat" },
    { icon: BarChart2, label: "Analytics", route: "/teacher/analytics" },
    { icon: Settings, label: "Settings", route: "/teacher/settings" },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-100">

      {/* HEADER */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 flex justify-between items-center">
        <Menu />
        <h1 className="font-semibold">
          {activeTab === "chat" ? "Class Chat" : "Study Material"}
        </h1>
        <div className="flex gap-3">
          <Search />
          <Bell />
        </div>
      </header>

      {/* TOGGLE */}
      <div className="bg-gray-200 py-2 flex justify-center gap-3">
        <button
          onClick={() => setActiveTab("chat")}
          className={`px-4 py-1 rounded-full ${
            activeTab === "chat"
              ? "bg-indigo-500 text-white"
              : "bg-gray-300"
          }`}
        >
          💬 Chat
        </button>

        <button
          onClick={() => setActiveTab("material")}
          className={`px-4 py-1 rounded-full ${
            activeTab === "material"
              ? "bg-indigo-500 text-white"
              : "bg-gray-300"
          }`}
        >
          📚 Study Material
        </button>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto p-4 pb-40">
        {activeTab === "chat" &&
          messages.map((msg) => {
            const isOwnMessage =
              msg.sender_id === currentUserId;

            return (
              <div
                key={msg._id}
                className={`flex mb-3 ${
                  isOwnMessage
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`relative max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow-md ${
                    isOwnMessage
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                      : "bg-white"
                  }`}
                >
                  {editId === msg._id ? (
                    <div className="flex gap-2">
                      <input
                        value={editText}
                        onChange={(e) =>
                          setEditText(e.target.value)
                        }
                        className="text-black px-2 py-1 rounded w-full"
                      />
                      <button
                        onClick={() => saveEdit(msg._id)}
                        className="bg-green-500 text-white px-3 rounded"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-end gap-2">
                        <span>{msg.message}</span>

                        <div className="flex items-center gap-1">
                          <span className="text-[11px] opacity-80">
                            {formatTime(msg.timestamp)}
                          </span>

                          {isOwnMessage && (
                            <div className="relative">
                              <button
                                onClick={() =>
                                  setMenuOpenId(
                                    menuOpenId === msg._id
                                      ? null
                                      : msg._id
                                  )
                                }
                              >
                                <MoreVertical size={14} />
                              </button>

                              {menuOpenId === msg._id && (
                                <div className="absolute right-0 top-6 bg-white text-black rounded-lg shadow-lg w-28 z-50 overflow-hidden">
                                  <button
                                    onClick={() => {
                                      setEditId(msg._id);
                                      setEditText(
                                        msg.message
                                      );
                                      setMenuOpenId(null);
                                    }}
                                    className="block w-full px-3 py-2 text-sm hover:bg-gray-100"
                                  >
                                    ✏ Edit
                                  </button>

                                  <button
                                    onClick={() => {
                                      deleteMessage(msg._id);
                                      setMenuOpenId(null);
                                    }}
                                    className="block w-full px-3 py-2 text-sm hover:bg-red-50 text-red-600"
                                  >
                                    🗑 Delete
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {msg.edited && (
                        <div className="text-[10px] opacity-70 mt-1">
                          edited
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}

        

        {activeTab === "material" && (

<div className="space-y-4">

  {materials.length === 0 ? (

    <div className="text-center text-gray-500 mt-20">

      No Study Material Available

    </div>

  ) : (

    materials.map((m) => (

      <div
        key={m._id}
        className="bg-white rounded-2xl shadow-md p-5"
      >

        <h2 className="text-xl font-bold">
          {m.subject}
        </h2>

        <p className="text-gray-600 mt-1">
          {m.topic}
        </p>

        <div className="mt-3 space-y-1">

          <p className="text-sm text-gray-500">
            👨‍🏫 {m.teacherName}
          </p>

          <p className="text-sm text-gray-500">
            🎓 {m.batch}
          </p>

        </div>

        <button
          onClick={() =>
            window.open(
              `http://localhost:5001${m.fileUrl}`,
              "_blank"
            )
          }
          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
        >
          Download Material
        </button>

      </div>

    ))

  )}

</div>

)}


        <div ref={bottomRef}></div>
      </div>

      {/* CHAT INPUT */}
      {activeTab === "chat" && (
        <div className="fixed bottom-16 left-0 w-full bg-white p-3 border-t flex gap-2">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border rounded-full px-4 py-2"
          />
          <button
            onClick={sendMessage}
            className="bg-indigo-500 text-white p-2 rounded-full"
          >
            <Send size={16} />
          </button>
        </div>
      )}

      {/* MATERIAL INPUT */}

      {activeTab === "material" && (

<div className="fixed bottom-16 left-0 w-full bg-white border-t p-4 shadow-lg">

  <div className="space-y-3">

    <input
      type="text"
      placeholder="Subject"
      value={subject}
      onChange={(e) => setSubject(e.target.value)}
      className="w-full border rounded-lg px-4 py-3"
    />

    <input
      type="text"
      placeholder="Topic"
      value={topic}
      onChange={(e) => setTopic(e.target.value)}
      className="w-full border rounded-lg px-4 py-3"
    />

    <select
      value={batch}
      onChange={(e) => setBatch(e.target.value)}
      className="w-full border rounded-lg px-4 py-3"
    >
      <option value="ALL">ALL</option>
      <option value="FY">FY</option>
      <option value="SY">SY</option>
      <option value="TY">TY</option>
      <option value="BCOM">BCOM</option>
    </select>

    <input
      type="file"
      onChange={(e) => setFile(e.target.files[0])}
      className="w-full"
    />

    <button
      onClick={uploadMaterial}
      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
    >
      Upload Study Material
    </button>

  </div>

</div>

)}  

      

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t flex justify-around py-2">
        {bottomNav.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className="flex flex-col items-center text-xs text-gray-500"
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}