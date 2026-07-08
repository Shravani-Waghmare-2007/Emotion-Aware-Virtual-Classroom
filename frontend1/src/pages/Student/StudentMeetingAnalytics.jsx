import {  useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  BookOpen,
  Smile,
  Activity,
  AlertTriangle,
} from "lucide-react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import StudentBottomBar from "../../components/StudentBottomBar";
export default function StudentMeetingAnalytics() {

  const navigate = useNavigate();
//   const location = useLocation();

  const { meetingId } = useParams();

const [meeting, setMeeting] = useState(null);

useEffect(() => {

  loadMeeting();

}, []);

const loadMeeting = async () => {

  try {

    const token = localStorage.getItem("token");

    const res = await axios.get(

      `http://localhost:5001/api/student/analytics/${meetingId}`,

      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    );

    setMeeting(res.data);

  }

  catch (err) {

    console.log(err);

  }
};

  if (meeting === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          No Analytics Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-5">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-5"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <h1 className="text-3xl font-bold">
          My Analytics
        </h1>

        <p className="mt-2 opacity-90">
          Personal Meeting Report
        </p>

      </header>

      <div className="max-w-6xl mx-auto p-5 space-y-6">

        {/* Meeting Details */}

        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">

              <BookOpen
                className="text-indigo-600"
                size={30}
              />

            </div>

            <div>

              <h2 className="text-2xl font-bold">

                {meeting.meetingName}

              </h2>

              <p className="text-indigo-600">

                {meeting.subject}

              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-4 gap-5 mt-8">

            <div className="bg-slate-50 rounded-xl p-4">

              <Calendar
                className="text-indigo-600 mb-2"
              />

              <p className="text-gray-500">

                Date

              </p>

              <h3 className="font-bold">

                {meeting.date}

              </h3>

            </div>

            <div className="bg-green-50 rounded-xl p-4">

              <Smile
                className="text-green-600 mb-2"
              />

              <p className="text-gray-500">

                Current Emotion

              </p>

              <h3 className="font-bold">

                {meeting.currentEmotion || "Happy"}

              </h3>

            </div>

            <div className="bg-blue-50 rounded-xl p-4">

              <Activity
                className="text-blue-600 mb-2"
              />

              <p className="text-gray-500">

                Engagement

              </p>

              <h3 className="font-bold">

                {meeting.engagement}%

              </h3>

            </div>

            <div className="bg-red-50 rounded-xl p-4">

              <AlertTriangle
                className="text-red-600 mb-2"
              />

              <p className="text-gray-500">

                Alerts

              </p>

              <h3 className="font-bold">

                {meeting.alerts}

              </h3>

            </div>

          </div>

        </div>
                {/* Emotion Chart */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">
            Emotion Distribution
          </h2>

          <div className="h-64 flex items-center justify-center">

            <div className="text-center">

              <Smile
                size={70}
                className="mx-auto text-yellow-500"
              />

              <p className="mt-4 text-gray-500">

                Emotion Pie Chart

              </p>

              <p className="text-sm text-gray-400">

                (Backend Connect Later)

              </p>

            </div>

          </div>

        </div>

        {/* Emotion History */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">

            Emotion History

          </h2>

          <div className="space-y-3">

            {(meeting.emotions || [
              "Happy",
              "Neutral",
              "Happy",
              "Sad",
              "Happy",
            ]).map((emotion, index) => (

              <div
                key={index}
                className="flex justify-between items-center border rounded-lg px-4 py-3"
              >

                <span>

                  Frame {index + 1}

                </span>

                <span className="font-semibold text-indigo-600">

                  {emotion}

                </span>

              </div>

            ))}

          </div>

        </div>

        

        </div>
        <StudentBottomBar />

      </div>


  );

}