
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const MeetingContext = createContext();

export const MeetingProvider = ({ children }) => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 FETCH MEETINGS FROM BACKEND
  const fetchMeetings = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      const url =
        user.role === "admin"
          ? "/admin/meetings"
          : "/teacher/meetings";

      const res = await api.get(url);
      setMeetings(res.data);
    } catch (err) {
      console.error("Failed to fetch meetings", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 CREATE MEETING
  const addMeeting = async (payload) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const url =
      user.role === "admin"
        ? "/admin/meetings"
        : "/teacher/meetings";

    await api.post(url, payload);
    await fetchMeetings();
  };

  // 🔹 UPDATE MEETING (🔥 FIXED)
  const updateMeeting = async (meetingId, payload) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const url =
      user.role === "admin"
        ? `/admin/meetings/${meetingId}`
        : `/teacher/meetings/${meetingId}`;

    await api.put(url, payload);
    await fetchMeetings();
  };

  // 🔹 DELETE MEETING
  const deleteMeeting = async (meetingId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const url =
      user.role === "admin"
        ? `/admin/meetings/${meetingId}`
        : `/teacher/meetings/${meetingId}`;

    await api.delete(url);
    await fetchMeetings();
  };

  // 🔥 AUTO LOAD + AUTO REFRESH
  useEffect(() => {
    fetchMeetings();

    const interval = setInterval(() => {
      fetchMeetings();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <MeetingContext.Provider
      value={{
        meetings,
        loading,
        fetchMeetings,
        addMeeting,
        updateMeeting,
        deleteMeeting,
      }}
    >
      {children}
    </MeetingContext.Provider>
  );
};

export const useMeetings = () => useContext(MeetingContext);
