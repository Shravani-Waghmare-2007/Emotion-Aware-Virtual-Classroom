
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Swal from "sweetalert2";

export default function Login() {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
        role,
      });

      const { token, user } = res.data;

      /* ===============================
         USER ISOLATION FIX
      =============================== */
      const prevUser = localStorage.getItem("user");

      if (prevUser) {
        const prevUserId = JSON.parse(prevUser)._id;

        if (prevUserId !== user._id) {
          localStorage.removeItem("meetings");
        }
      }

      /* ===============================
         STORE AUTH DATA
      =============================== */
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("remember", remember ? "true" : "false");

      Swal.fire({
        icon: "success",
        title: "Login Successfully",
        text:
          user.role === "admin"
            ? "Welcome Admin!"
            : `Welcome ${user.name}!`,
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        if (user.role === "admin") {
          navigate("/admin");
        } else if (user.role === "teacher") {
          navigate("/teacher");
        } else if (user.role === "student") {
          navigate("/student");
        }
      });
    } catch (error) {
      let message = "Invalid email or password";

      if (error.response) {
        if (error.response.status === 401) {
          message = "Invalid email or password";
        } else if (error.response.status === 403) {
          message = "Unauthorized access";
        }
      }

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: message,
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f7ff] p-4">
      <div className="bg-white rounded-3xl shadow-[0_12px_30px_rgba(59,130,246,0.18)] w-full max-w-sm p-6">

        {/* Logo */}
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 rounded-2xl p-3 w-16 h-16 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C9.243 2 7 4.243 7 7c0 1.657 1.343 3 3 3s3-1.343 3-3c0-2.757-2.243-5-5-5zM12 8c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0 3c-2.673 0-8 1.337-8 4v2h16v-2c0-2.663-5.327-4-8-4z" />
            </svg>
          </div>

          <div className="ml-3">
            <h1 className="text-xl font-bold text-gray-800">
              SmartClass
            </h1>

            <p className="text-xs text-gray-500">
              ✨ Emotion-Aware Learning
            </p>
          </div>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <button
            type="button"
            onClick={() => setRole("teacher")}
            className={`py-2 rounded-lg transition ${
              role === "teacher"
                ? "bg-blue-600 text-white"
                : "bg-[#eaf1ff] text-gray-600"
            }`}
          >
            Teacher
          </button>

          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`py-2 rounded-lg transition ${
              role === "admin"
                ? "bg-blue-600 text-white"
                : "bg-[#eaf1ff] text-gray-600"
            }`}
          >
            Admin
          </button>

          <button
            type="button"
            onClick={() => setRole("student")}
            className={`py-2 rounded-lg transition ${
              role === "student"
                ? "bg-blue-600 text-white"
                : "bg-[#eaf1ff] text-gray-600"
            }`}
          >
            Student
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            Remember me
          </label>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}

