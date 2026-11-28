
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Landing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    try {
      setLoading(true);

      const response = await api.post("/auth/demo");

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");

    } catch (error) {
      console.error("Demo Login Error:", error);
      alert(error.response?.data?.message || "Unable to start demo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-6">

      <h1 className="text-5xl font-bold mb-4">
        CodeCollab
      </h1>

      <p className="text-gray-400 text-center text-lg mb-8">
        Code together. Build together. Collaborate in real time.
      </p>

      <button
        onClick={handleDemoLogin}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-10 py-3 rounded-lg font-semibold mb-5"
      >
        {loading ? "Starting Demo..." : "Try Demo"}
      </button>

      <p className="text-gray-400 mb-4">
        Or continue with your account
      </p>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold"
        >
          Register
        </Link>
      </div>

    </div>
  );
};

export default Landing;
