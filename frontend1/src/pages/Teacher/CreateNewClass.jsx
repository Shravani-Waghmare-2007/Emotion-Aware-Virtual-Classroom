
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMeetings } from "../../context/MeetingContext";
import TeacherBottomBar from "../../components/TeacherBottomBar"; // ✅ added

export default function CreateNewClass() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addMeeting, updateMeeting } = useMeetings();

  const user = JSON.parse(localStorage.getItem("user"));

  const isEdit = location.state?.isEdit || false;
  const meetingData = location.state?.meeting || null;

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [standard, setStandard] = useState("");

  /* 🔥 PREFILL FORM WHEN EDIT */
  useEffect(() => {
    if (isEdit && meetingData) {
      setSubject(meetingData.subject || "");
      setTopic(meetingData.topic || "");
      setDate(meetingData.date || "");
      setTime(meetingData.time || "");
      setEndTime(meetingData.endTime || "");
      setStandard(meetingData.standard || "");
    }
  }, [isEdit, meetingData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const meeting = {
      meetingId: isEdit
        ? meetingData.meetingId
        : Date.now().toString(),
      subject,
      topic,
      date,
      time,
      endTime,
      standard,
      createdBy: "teacher",
      teacherId: user._id,
    };

    if (isEdit) {
      updateMeeting(meetingData.meetingId, meeting);
    } else {
      addMeeting(meeting);
    }

    navigate("/teacher");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-20"> {/* ✅ pb added */}

      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

        <h2 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit Class" : "Create New Class"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border rounded-lg p-2"
            required
          />

          <input
            type="text"
            placeholder="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border rounded-lg p-2"
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-lg p-2"
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm">Start Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border rounded-lg p-2"
                required
              />
            </div>

            <div>
              <label className="text-sm">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full border rounded-lg p-2"
                required
              />
            </div>
          </div>

          <select
            value={standard}
            onChange={(e) => setStandard(e.target.value)}
            className="w-full border rounded-lg p-2"
            required
          >
            <option value="">Select Standard</option>
            <option value="ALL">ALL</option>
            <option value="FY">FY</option>
            <option value="SY">SY</option>
            <option value="TY">TY</option>
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg"
          >
            {isEdit ? "Update Class" : "Save Class"}
          </button>

        </form>
      </div>

      {/* ✅ Bottom Bar (Fixed) */}
      <div className="fixed bottom-0 left-0 w-full">
        <TeacherBottomBar />
      </div>

    </div>
  );
}