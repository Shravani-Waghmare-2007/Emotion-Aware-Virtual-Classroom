
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= CONTEXT ================= */
import { MeetingProvider } from "./context/MeetingContext";

/* ================= COMMON PAGES ================= */
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";

/* ================= ADMIN PAGES ================= */
import AdminDashboard from "./pages/Admin/AdminDashboard";
import NoticeBoard from "./pages/Admin/NoticeBoard";
import AddUser from "./pages/Admin/AddUser";
import StudentList from "./pages/Admin/StudentList";
import TeacherList from "./pages/Admin/TeacherList";
import Settings from "./pages/Admin/Settings";
import EditProfile from "./pages/Admin/EditProfile";
import CreateMeeting from "./pages/Admin/CreateMeeting";
import ManageClass from "./pages/Admin/ManageClass";
import AdminAnalytics from "./pages/Admin/AdminAnalytics";

/* ================= TEACHER PAGES ================= */
import TeacherDashboard from "./pages/Teacher/TeacherDashboard";
import CreateNewClass from "./pages/Teacher/CreateNewClass";
import Students from "./pages/Teacher/Students";
import ShareMeetingLinkPage from "./pages/Teacher/ShareMeetingLinkPage";
import TeacherSettings from "./pages/Teacher/TeacherSettings";
import TodayMeetings from "./pages/Teacher/TodayMeetings";
import ClassChat from "./pages/Teacher/Study_Material";
import TeacherAddStudent from "./pages/Teacher/TeacherAddStudent";
import AnalyticsHistory from "./pages/Teacher/AnalyticsHistory";
import AnalyticsLive from "./pages/Teacher/AnalyticsLive";
import MeetingAnalytics from "./pages/Teacher/MeetingAnalytics";
import AllMeetings from "./pages/Teacher/AllMeetings";

/* ================= Student ================= */
import StudentDashboard from "./pages/Student/StudentDashboard";
import StudentNoticeBoard from "./pages/Student/StudentNoticeBoard";
import StudentClasses from "./pages/Student/StudentClasses";
import StudentChat from "./pages/Student/StudentChat";
import StudentStudyMaterial from "./pages/Student/StudentStudyMaterial";
import StudentSettings from "./pages/Student/StudentSettings";
import StudentAnalyticsHistory from "./pages/Student/StudentAnalyticsHistory";
import StudentMeetingAnalytics from "./pages/Student/StudentMeetingAnalytics";

/*===================Meeting========================*/
import AdminMeeting from "./pages/Meetings/AdminMeeting";
import TeacherMeeting from "./pages/Meetings/TeacherMeeting";
import StudentMeeting from "./pages/Meetings/StudentMeeting";


/* ================= ROUTES ================= */
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>
      <MeetingProvider key={user?._id || "guest"}>
        <Routes>
          {/* ========== PUBLIC ROUTES ========== */}
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />

          {/* ========== ADMIN ROUTES ========== */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/notices"
            element={
              <ProtectedRoute allowedRole="admin">
                <NoticeBoard role="admin" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/add-user"
            element={
              <ProtectedRoute allowedRole="admin">
                <AddUser />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/students"
            element={
              <ProtectedRoute allowedRole="admin">
                <StudentList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/teachers"
            element={
              <ProtectedRoute allowedRole="admin">
                <TeacherList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute allowedRole="admin">
                <Settings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/edit-profile"
            element={
              <ProtectedRoute allowedRole="admin">
                <EditProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/create-meeting"
            element={
              <ProtectedRoute allowedRole="admin">
                <CreateMeeting />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/manage-class"
            element={
              <ProtectedRoute allowedRole="admin">
                <ManageClass />
              </ProtectedRoute>
            }
          />

          
          <Route
            path="/admin/analytics/:id"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminAnalytics />
              </ProtectedRoute>
            }
          />

          {/* ========== TEACHER ROUTES ========== */}
          <Route
            path="/teacher"
            element={
              <ProtectedRoute allowedRole="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/create-class"
            element={
              <ProtectedRoute allowedRole="teacher">
                <CreateNewClass />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/students"
            element={
              <ProtectedRoute allowedRole="teacher">
                <Students />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/share-meeting"
            element={
              <ProtectedRoute allowedRole="teacher">
                <ShareMeetingLinkPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/notices"
            element={
              <ProtectedRoute allowedRole="teacher">
                <NoticeBoard role="teacher" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/settings"
            element={
              <ProtectedRoute allowedRole="teacher">
                <TeacherSettings />
              </ProtectedRoute>
            }
          />
 <Route
  path="/teacher/analytics"
  element={
    <ProtectedRoute allowedRole="teacher">
      <AnalyticsHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/teacher/analytics/:meetingId"
  element={
    <ProtectedRoute allowedRole="teacher">
      <MeetingAnalytics />
    </ProtectedRoute>
  }
/>

          <Route
            path="/teacher/today-meetings"
            element={
              <ProtectedRoute allowedRole="teacher">
                <TodayMeetings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/chat"
            element={
              <ProtectedRoute allowedRole="teacher">
                <ClassChat />
              </ProtectedRoute>
            }
          />

          

          <Route
            path="/teacher/add-student"
            element={
              <ProtectedRoute allowedRole="teacher">
                <TeacherAddStudent />
              </ProtectedRoute>
            }
          />

          <Route
  path="/teacher/all-meetings"
  element={
    <ProtectedRoute allowedRole="teacher">
      <AllMeetings />
    </ProtectedRoute>
  }
/>

           <Route
          path="/teacher/live-analytics/:meetingId"
          element={
              <ProtectedRoute allowedRole="teacher">
                <AnalyticsLive />
              </ProtectedRoute>
            }
          />

            {/* ========== STUDENT ROUTES ========== */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
  path="/student/notices"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentNoticeBoard />
    </ProtectedRoute>
  }
/>

    <Route
  path="/student/classes"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentClasses />
    </ProtectedRoute>
  }
/>
    <Route
  path="/student/chat"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentChat />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/materials"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentStudyMaterial />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/settings"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentSettings />
    </ProtectedRoute>
  }
/>


{/* ================= STUDENT ANALYTICS ================= */}

<Route
  path="/student/history"
  element={
    <ProtectedRoute role="student">
      <StudentAnalyticsHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/analytics/:meetingId"
  element={
    <ProtectedRoute role="student">
      <StudentMeetingAnalytics />
    </ProtectedRoute>
  }
/>


{/* ==========Meeting routs================= */}

 <Route
            path="/admin/meeting/:id"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminMeeting />
              </ProtectedRoute>
            }
          />


<Route
          path="/teacher/meeting/:id"
          element={
              <ProtectedRoute allowedRole="teacher">
                <TeacherMeeting />
              </ProtectedRoute>
            }
          />

<Route
  path="/student/meeting/:id"
  element={
    <ProtectedRoute>
      <StudentMeeting />
    </ProtectedRoute>
  }
/>





        </Routes>
      </MeetingProvider>
    </BrowserRouter>
  );
}

export default App;