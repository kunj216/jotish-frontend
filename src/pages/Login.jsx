import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "testuser" && password === "Test123") {
      localStorage.setItem("isAuth", "true");
      navigate("/list");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F7D046] via-[#FDE68A] to-[#FFF8DC] overflow-hidden">
      {/* Center Zodiac Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/zodiac-wheel2.png"
          className="w-[70%] max-w-[900px] opacity-20"
          alt="zodiac"
        />
      </div>

      {/* Login Card */}
      <div className="relative z-10 bg-white p-8 rounded-2xl shadow-xl w-96">
        <h2 className="text-2xl font-bold font-poppins text-center mb-6 text-gray-700">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="border-2 border-gray-700 w-full bg-[#face2e] text-gray-700 p-3 rounded-lg hover:bg-[#e69b00] hover:text-white transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
