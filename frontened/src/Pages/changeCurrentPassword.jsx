import { useState , useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeCurrentPassword } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(changeCurrentPassword(formData));

    if (changeCurrentPassword.fulfilled.match(result)) {
      setSuccessMsg("Password changed successfully.");
      setFormData({ oldPassword: "", newPassword: "" });
    }
  };

  useEffect(() => {
  if (successMsg) {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2000);
    return () => clearTimeout(timer);
  }
}, [successMsg, navigate]);


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] text-white">
      <div className="max-w-md w-full p-6 border rounded-lg shadow-md bg-[#151521]/70 backdrop-blur-md">
        <h2
          className="text-3xl font-bold bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF]
          bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
          hover:scale-105 transition-all duration-300 ease-in-out mb-4 text-center"
        >
          Change Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-white">Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 focus:border-[#6C63FF] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-white">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 focus:border-[#6C63FF] focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] shadow-lg shadow-purple-500/40 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300"
          >
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>

        {successMsg && <p className="mt-4 text-green-400 text-center">{successMsg}</p>}
        {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default ChangePassword;
