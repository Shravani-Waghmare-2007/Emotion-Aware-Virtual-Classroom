import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import StudentBottomBar from "../../components/StudentBottomBar";

export default function StudentNoticeBoard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await api.get("/notices/student");
      setNotices(res.data);
    } catch (err) {
      console.log(err);
      setNotices([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    // <div className="min-h-screen bg-slate-100">
    <div className="min-h-screen bg-slate-100 pb-20">

      {/* Header */}
      {/* <div className="bg-white shadow-sm h-16 flex items-center px-5"> */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-b-2xl shadow">
        <button
          onClick={() => navigate(-1)}
          className="mr-4"
        >
          <ArrowLeft size={28} py-4 ClassName="text-white"/>
        </button>

        <h1 className="text-3xl px-8 pt-0 font-normal">
          Notice Board
        </h1>
      </div>

      {/* Body */}

      {loading ? (
        <div className="flex justify-center items-center h-[80vh]">
          <p className="text-gray-500 text-lg">
            Loading...
          </p>
        </div>
      ) : notices.length === 0 ? (
        <div className="flex justify-center items-center h-[80vh]">
          <p className="text-3xl text-gray-700">
            No Notices Available
          </p>
        </div>
      ) : (
        <div className="p-5 space-y-5">

          {notices.map((notice) => (
            <div
              key={notice._id}
              className="bg-white rounded-2xl shadow-md p-5"
            >
              <h2 className="text-xl font-bold">
                {notice.title}
              </h2>

              <p className="text-gray-600 mt-3">
                {notice.message}
              </p>

              <div className="flex justify-between mt-5 text-sm text-gray-500">
                <span>
                  {notice.createdBy}
                </span>

                <span>
                  {new Date(
                    notice.createdAt
                  ).toLocaleDateString("en-GB")}
                </span>
              </div>
            </div>
          ))}

        </div>
      )}
      <StudentBottomBar />
    </div>
    
  );
}