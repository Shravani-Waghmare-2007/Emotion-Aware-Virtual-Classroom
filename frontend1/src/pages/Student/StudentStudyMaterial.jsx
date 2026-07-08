import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import api from "../../api/axios";
import { Download } from "lucide-react";
import {
  ArrowLeft,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentStudyMaterial() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState("study");

    useEffect(() => {
  if (activeTab === "study") {
    fetchMaterials();
  }
}, [activeTab]);

    const fetchMaterials = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    const batch = user?.batch || "ALL";

    const res = await api.get(
      `/materials/student/${batch}`
    );

    setMaterials(res.data);

  } catch (err) {
    console.log(err);
  }
};

    const downloadFile = (file) => {
  if (!file) return;

  const url = file.startsWith("http")
    ? file
    : `http://localhost:5001${file}`;

  window.open(url, "_blank");
};

  return (
    <div className="min-h-screen bg-slate-100 pb-24 flex flex-col">

      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow">

        <div className="flex items-center px-5 py-5">

          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={28} />
          </button>

          <h1 className="flex-1 text-center text-3xl font-semibold mr-8">
            Study Material
          </h1>

        </div>

      </header>

      {/* Toggle Buttons */}

      <div className="bg-white py-4 shadow-sm">

        <div className="flex justify-center gap-4">

          <button
  onClick={() => navigate("/student/chat")}
  className={`flex items-center gap-2 px-8 py-3 rounded-full text-lg font-medium transition ${
    activeTab === "chat"
      ? "bg-indigo-600 text-white"
      : "bg-gray-100 text-gray-700"
  }`}
>
  <MessageCircle size={22} />
  Chat
</button>

          <button
            onClick={() => setActiveTab("study")}
            className={`flex items-center gap-2 px-8 py-3 rounded-full text-lg font-medium transition ${
              activeTab === "study"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            <BookOpen size={22} />
            Study Material
          </button>

        </div>

      </div>

      {/* Content */}

      <div className="flex-1 flex items-center justify-center px-4">

        {activeTab === "chat" ? (

          <div className="text-center">

            <MessageCircle
              size={60}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 text-2xl font-semibold text-gray-700">
              No Messages
            </h2>

            <p className="text-gray-500 mt-2">
              Chat will appear here.
            </p>

            

          </div>

        ) : (

          <div className="flex-1 overflow-y-auto px-5 py-6">

  {materials.length === 0 ? (

    <div className="text-center mt-32">

      <BookOpen
        size={60}
        className="mx-auto text-gray-300"
      />

      <h2 className="mt-4 text-2xl font-semibold text-gray-700">
        No Study Material Available
      </h2>

    </div>

  ) : (

    <div className="space-y-5">

      {materials.map((m) => (

        <div
          key={m._id}
          className="bg-white rounded-2xl shadow p-5"
        >

          <h2 className="text-xl font-bold">
            {m.subject}
          </h2>

          <p className="text-gray-600 mt-1">
            {m.topic}
          </p>

          <p className="text-sm text-gray-500 mt-2">
  Uploaded By : {m.teacherName || "Teacher"}
</p>

<p className="text-sm text-gray-500">
  Batch : {m.batch || m.standard}
</p>

          <button
            onClick={() => downloadFile(m.fileUrl)}
            className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Download Material
          </button>

        </div>

      ))}

    </div>

  )}

</div>

        )}

      </div>

      <StudentBottomBar />

    </div>
  );
}