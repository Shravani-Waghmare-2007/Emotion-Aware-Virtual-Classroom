import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMeetings } from "../../context/MeetingContext";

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
  const [audience, setAudience] = useState(""); // 🔥 NEW (Teacher/Student)

  useEffect(() => {
    if (isEdit && meetingData) {
      setSubject(meetingData.subject || "");
      setTopic(meetingData.topic || "");
      setDate(meetingData.date || "");
      setTime(meetingData.time || "");
      setEndTime(meetingData.endTime || "");
      setAudience(meetingData.audience || "");
    }
  }, [isEdit, meetingData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!endTime) {
      alert("Please select End Time");
      return;
    }

    if (time >= endTime) {
      alert("End Time must be greater than Start Time");
      return;
    }

    const meeting = {
      meetingId: isEdit
        ? meetingData.meetingId
        : Date.now().toString(),
      subject,
      topic,
      date,
      time,
      endTime,
      audience, // 🔥 SAVE DROPDOWN VALUE
      createdBy: "teacher",
      teacherId: user._id,
      isEnded: false,
    };

    if (isEdit) {
      updateMeeting(meetingData.meetingId, meeting);
    } else {
      addMeeting(meeting);
    }

    navigate(
  user.role === "admin"
    ? "/admin/manage-class"
    : "/teacher"
);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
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
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            placeholder="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-lg p-3"
            required
          />

          {/* START TIME */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Start Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          {/* END TIME */}
          <div>
            <label className="block text-sm font-medium mb-1">
              End Time
            </label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          {/* 🔥 TEACHER / STUDENT DROPDOWN */}
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Audience</option>
            <option value="Teacher">Teacher</option>
            <option value="Student">Student</option>
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium"
          >
            {isEdit ? "Update Class" : "Save Class"}
          </button>

        </form>
      </div>
    </div>
  );
}