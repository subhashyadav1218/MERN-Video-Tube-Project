import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, isLoggedIn } = useSelector((state) => state.auth);

  const [customError, setCustomError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));

    // Check if login failed
    if (result.meta.requestStatus === "rejected") {
      setCustomError("Password not correct");
    } else {
      setCustomError("");
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] px-4">
      <form
        className="bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] overflow-x-hidden shadow-lg rounded-2xl w-full max-w-md p-8"
        onSubmit={handleSubmit}
      >
        <div className="relative text-center">
          <h1
            className="text-3xl font-bold bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF]
              bg-clip-text text-transparent 
              drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
              hover:scale-105 transition-all duration-300 ease-in-out"
          >
            VideoTube
          </h1>
          <img
            src="https://dynamic.design.com/asset/logo/891e0078-356d-4ee2-958d-7f99942cb864/logo-search-grid-2x?logoTemplateVersion=1&v=638904330532930000&text=VideoTube&layout=auto&colorpalette=purple"
            alt="VideoTube"
            className="h-11 sm:h-19 absolute left-13 top-0"
          />
        </div>

        <p
          className="text-4xl font-extrabold text-center mb-8 
          bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF] 
          bg-clip-text text-transparent 
          drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
          hover:scale-105 transition-all duration-300 ease-in-out mt-1"
        >
          Login to your account
        </p>

        <div className="mb-4">
          <label className="block text-white font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="mb-4">
          <label className="block text-white font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Error message display */}
        {(customError || error) && (
          <p className="text-red-500 text-sm mb-2 text-center">
            {customError || error}
          </p>
        )}

        {isLoggedIn && (
          <p className="text-green-600 text-sm mb-2 text-center">
            Logged in successfully!
          </p>
        )}

        <div className="flex justify-between text-white items-center mb-6">
          <Link to="/change-password">Forgot password?</Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] shadow-lg shadow-purple-500/40 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-white text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/register" className="text-sm text-white hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
