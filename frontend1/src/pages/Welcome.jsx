
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f7ff] p-4">
      <div className="bg-white rounded-3xl shadow-[0_12px_30px_rgba(59,130,246,0.18)] p-8 w-full max-w-sm text-center relative overflow-hidden">
        
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-100 rounded-2xl p-4 w-20 h-20 flex items-center justify-center shadow-inner">
            <svg
              className="w-10 h-10 text-blue-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C9.243 2 7 4.243 7 7c0 1.657 1.343 3 3 3s3-1.343 3-3c0-2.757-2.243-5-5-5zM12 8c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0 3c-2.673 0-8 1.337-8 4v2h16v-2c0-2.663-5.327-4-8-4z"/>
            </svg>
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-2xl font-bold mb-2 text-gray-800">
          Smart<span className="text-blue-600">Class</span>
        </h1>
        <p className="text-sm mb-6 text-gray-500">
          ✨ Emotion-Aware Learning
        </p>

        {/* Continue Button */}
        <button
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-full w-full hover:bg-blue-700 transition shadow-md"
          onClick={() => navigate("/Login")}
        >
          Continue to SmartClass
        </button>

        {/* Footer Text */}
        <div className="mt-6 text-xs text-gray-500">
          🎓 Emotion-Aware Virtual Classroom<br />
          Powered by AI • Built for Education
        </div>

        {/* Soft Decorative Elements */}
        <div className="absolute top-4 left-4 w-10 h-10 bg-blue-100 rounded-full opacity-40"></div>
        <div className="absolute bottom-6 right-6 w-14 h-14 bg-blue-200 rounded-full opacity-30"></div>
      </div>
    </div>
  );
}

