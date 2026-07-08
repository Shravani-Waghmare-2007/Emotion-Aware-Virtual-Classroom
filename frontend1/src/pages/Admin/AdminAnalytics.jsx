import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

export default function AdminAnalytics() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const meeting = location.state?.meeting || {};

  const meetingId = useMemo(() => {
    return (meeting?.meetingId || id || "").toString().trim();
  }, [meeting, id]);

  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState({
    totalCaptures: 0,
    happy: 0,
    neutral: 0,
    other: 0,
  });
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!meetingId) {
      setLoading(false);
      setErrorMsg("Meeting ID missing");
      return;
    }

    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setErrorMsg("");

        const res = await api.get(`/admin/emotion-analytics/${meetingId}`);

        setRows(Array.isArray(res.data?.records) ? res.data.records : []);
        setSummary({
          totalCaptures: res.data?.summary?.totalCaptures || 0,
          happy: res.data?.summary?.happy || 0,
          neutral: res.data?.summary?.neutral || 0,
          other: res.data?.summary?.other || 0,
        });
      } catch (error) {
        console.error("Failed to fetch analytics", error);

        const backendMessage =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to load analytics";

        setErrorMsg(backendMessage);
        setRows([]);
        setSummary({
          totalCaptures: 0,
          happy: 0,
          neutral: 0,
          other: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [meetingId]);

  return (
    <div className="min-h-screen bg-[#f3f7ff] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-blue-600 text-white rounded-2xl px-6 py-5 shadow-md flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Emotion Analytics</h1>
            <p className="text-sm opacity-90">Meeting ID: {meetingId || "-"}</p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium"
          >
            Back
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Card title="Total Captures" value={summary.totalCaptures} />
          <Card title="Happy" value={summary.happy} />
          <Card title="Neutral" value={summary.neutral} />
          <Card title="Confused / Other" value={summary.other} />
        </div>

        <div className="bg-white rounded-2xl shadow mt-6 overflow-hidden">
          <div className="px-5 py-4 border-b">
            <h2 className="text-lg font-semibold">Emotion Records</h2>
          </div>

          {loading ? (
            <div className="p-6 text-center text-gray-500">
              Loading analytics...
            </div>
          ) : errorMsg ? (
            <div className="p-6 text-center text-red-600 font-medium">
              {errorMsg}
            </div>
          ) : rows.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No emotion records found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3">Student ID</th>
                    <th className="text-left px-4 py-3">Emotion</th>
                    <th className="text-left px-4 py-3">Confidence</th>
                    <th className="text-left px-4 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((item, index) => (
                    <tr key={item._id || index} className="border-t">
                      <td className="px-4 py-3">{item.studentId || "-"}</td>
                      <td className="px-4 py-3 capitalize">
                        {item.emotion || "-"}
                      </td>
                      <td className="px-4 py-3">
                        {item.confidence != null
                          ? Number(item.confidence).toFixed(2)
                          : "-"}
                      </td>
                      <td className="px-4 py-3">
                        {item.timestamp
                          ? new Date(item.timestamp).toLocaleString()
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  );
}