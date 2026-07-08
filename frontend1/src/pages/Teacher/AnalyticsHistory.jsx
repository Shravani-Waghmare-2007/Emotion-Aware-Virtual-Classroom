import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";

import TeacherBottomBar from "../../components/TeacherBottomBar";
// import OverviewCards from "../../components/Analytics/OverviewCards";
import MeetingHistoryCards from "../../components/Analytics/MeetingHistoryCards";
import SearchBar from "../../components/Analytics/SearchBar";
import axios from "axios";


export default function Analytics() {
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  // const [overview, setOverview] = useState([]);

const [meetings, setMeetings] = useState([]);

const [loading, setLoading] = useState(true);

useEffect(() => {

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }

    loadAnalytics();

}, []); 


const loadAnalytics = async () => {

    try {

        const token = localStorage.getItem("token");

        const historyRes = await axios.get(
            "http://localhost:5001/api/analytics-history/history",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        // setOverview(overviewRes.data);

        setMeetings(historyRes.data);

    }
    catch (err) {

    console.error("Analytics Load Error:", err);

    // setOverview([]);

    setMeetings([]);

}
    finally{

        setLoading(false);

    }

}

  const filteredMeetings = meetings.filter((meeting) => {

  const keyword = searchTerm.toLowerCase();

  return (

    meeting.meetingName?.toLowerCase().includes(keyword) ||

    meeting.subject?.toLowerCase().includes(keyword) ||

    meeting.topic?.toLowerCase().includes(keyword)

  );

});


if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <h2 className="text-xl font-semibold text-indigo-600">
        Loading Analytics...
      </h2>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}

      <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 sm:px-4 py-5 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg sm:text-2xl font-semibold">
            Teacher Analytics
          </h1>

          <p className="text-sm opacity-90 mt-1">
            Analyze previous meetings and student engagement.
          </p>
        </div>
      </header>

      {/* Main */}

      <main className="flex-1 px-3 sm:px-4 lg:px-5 py-4 pb-28">
        <div className="max-w-7xl mx-auto space-y-5">

          {/* Teacher Card */}

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center">
                <BookOpen className="text-indigo-600" size={28} />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-800">
                  {user?.name || "Teacher"}
                </h2>

                <p className="text-slate-500">
                  Meeting Analytics Dashboard
                </p>
              </div>
            </div>
          </div>

          {/* Overview */}

          {/* <OverviewCards overview={overview} /> */}
          <div className="flex justify-end mb-5">
  <SearchBar
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
  />
</div>

          {/* Meeting History */}

          <MeetingHistoryCards meetings={filteredMeetings} />
        </div>
      </main>

      {/* Bottom Navigation */}

      <TeacherBottomBar />
    </div>
  );
}