import { useEffect, useState } from "react";
import axios from "axios";
import {
  Calendar,
  UserCheck,
  Activity,
  AlertTriangle,
  Eye,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import StudentBottomBar from "../../components/StudentBottomBar";

const API = "http://localhost:5001";

export default function AnalyticsHistory() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [meetings, setMeetings] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {

  try {

    const token = localStorage.getItem("token");

   const res = await axios.get(
  `${API}/api/student/history`,
      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    );

    setMeetings(res.data);

  }

  catch (err) {

    console.log(err);

  }

  finally {

    setLoading(false);

  }

};

  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <h2 className="text-xl font-semibold">
          Loading...
        </h2>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-slate-100 pb-24">

      {/* Header */}

      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6">

        <h1 className="text-3xl font-bold">
          My Analytics
        </h1>

        <p className="mt-2 opacity-90">
          Welcome {user?.name}
        </p>

      </div>

      {/* Meeting Cards */}

      <div className="max-w-6xl mx-auto p-5 space-y-5">

        {
          meetings.length === 0 ? (

            <div className="bg-white rounded-2xl shadow p-8 text-center">

              <h2 className="text-xl font-semibold text-gray-600">

                No Analytics Available

              </h2>

            </div>

          ) : (

            meetings.map((meeting) => (

              <div
                key={meeting.meetingId}
                className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
              >

                {/* Meeting Name */}

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="text-2xl font-bold text-slate-800">

                      {meeting.meetingName}

                    </h2>

                    <p className="text-indigo-600 mt-1">

                      {meeting.subject}

                    </p>

                  </div>

                  <Calendar
                    className="text-indigo-500"
                    size={30}
                  />

                </div>

                {/* Details */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

                  {/* Attendance */}

                  <div className="bg-green-50 rounded-xl p-4">

                    <div className="flex items-center gap-2">

                      <UserCheck
                        className="text-green-600"
                        size={22}
                      />

                      <h3 className="font-semibold">
                        Attendance
                      </h3>

                    </div>

                    <p className="text-2xl font-bold text-green-700 mt-3">

                      {meeting.attendance}

                    </p>

                  </div>

                  {/* Engagement */}

                  <div className="bg-blue-50 rounded-xl p-4">

                    <div className="flex items-center gap-2">

                      <Activity
                        className="text-blue-600"
                        size={22}
                      />

                      <h3 className="font-semibold">
                        Engagement
                      </h3>

                    </div>

                    <p className="text-2xl font-bold text-blue-700 mt-3">

                      {meeting.engagement}%

                    </p>

                  </div>

                  {/* Alerts */}

                  <div className="bg-red-50 rounded-xl p-4">

                    <div className="flex items-center gap-2">

                      <AlertTriangle
                        className="text-red-600"
                        size={22}
                      />

                      <h3 className="font-semibold">
                        Alerts
                      </h3>

                    </div>

                    <p className="text-2xl font-bold text-red-700 mt-3">

                      {meeting.alerts}

                    </p>

                  </div>

                </div>

                {/* View Button */}

                <div className="mt-6 flex justify-end">

                  <button
  onClick={() =>
    navigate(
      `/student/analytics/${meeting.meetingId}`
    )
  }
  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl"
>

  <Eye size={18} />

  View Analytics

</button>
                </div>

              </div>

            ))

          )

        }

      </div>
      <StudentBottomBar />

    </div>
    

  );

}