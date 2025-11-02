import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import { Link } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();

  const [fields, setFields] = useState({
    username: "",
    email: "",
    fullname: "",
    password: "",
  });

  const [avatar, setAvatar] = useState(null);
  const [coverimage, setCoverImage] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (name === "avatar") {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
    if (name === "coverimage") {
      setCoverImage(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) =>
        formData.append(key, value)
      );
      if (avatar) formData.append("avatar", avatar);
      if (coverimage) formData.append("coverimage", coverimage);

      const response = await axios.post("/api/v1/users/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      dispatch(login(response.data.user));
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254]  overflow-x-hidden">
 
      <header className="relative flex items-center justify-center  border-b border-slate-200 px-10 py-4">

               <h1 className="text-5xl font-extrabold text-center mb-8 
                bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF] 
                bg-clip-text text-transparent 
                drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
                hover:scale-105 transition-all duration-300 ease-in-out">
              Create Your Account
            </h1>
      </header>
    
      <main className="flex flex-1 items-center justify-center py-12 sm:py-16 md:py-20">
        <div className="w-full max-w-lg px-4">
          <div className="text-center">
            <p className="mt-4 text-white">
              Join our community and start connecting.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <div className="space-y-4">
              <input
                name="username"
                value={fields.username}
                onChange={handleChange}
                placeholder="Username"
                required
                className="form-input h-14 w-full rounded-lg border-slate-300 bg-transparent p-4 text-base placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
              />
              <input
                name="email"
                type="email"
                value={fields.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="form-input h-14 w-full rounded-lg border-slate-300 bg-transparent p-4 text-base placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
              />
              <input
                name="fullname"
                value={fields.fullname}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="form-input h-14 w-full rounded-lg border-slate-300 bg-transparent p-4 text-base placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
              />
              <input
                name="password"
                type="password"
                value={fields.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="form-input h-14 w-full rounded-lg border-slate-300 bg-transparent p-4 text-base placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>


            <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-slate-300 p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-400">
                add_a_photo
              </span>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Upload Avatar</p>
                <p className="text-xs text-slate-500">400x400px recommended</p>
              </div>
              <input
                type="file"
                name="avatar"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="hidden"
                id="avatarUpload"
              />
              <label
                htmlFor="avatarUpload"
                className="h-10 cursor-pointer rounded-lg bg-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-300 flex items-center justify-center"
              >
                Choose File
              </label>
              {avatarPreview && (
                <img
                  src={avatarPreview}
                  alt="Avatar Preview"
                  className="mt-3 w-20 h-20 rounded-full object-cover ring-4 ring-blue-400 shadow-md"
                />
              )}
            </div>


            <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-slate-300 p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-400">
                add_photo_alternate
              </span>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Upload Cover Image</p>
                <p className="text-xs text-slate-500">1200x600px recommended</p>
              </div>
              <input
                type="file"
                name="coverimage"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="coverUpload"
              />
              <label
                htmlFor="coverUpload"
                className="h-10 cursor-pointer rounded-lg bg-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-300 flex items-center justify-center"
              >
                Choose File
              </label>
              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="Cover Preview"
                  className="mt-3 w-full h-40 rounded-lg object-cover ring-4 ring-blue-300 shadow-md"
                />
              )}
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}
            {success && (
              <p className="text-green-600 text-sm">🎉 Registered successfully!</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full items-center justify-center rounded-lg bg-[#13a4ec] text-base font-bold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] shadow-lg shadow-purple-500/40 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300"
            >
              {loading ? "Registering..." : "Register"}
            </button>
            <p className="mt-4 text-center text-sm text-white">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-[#13a4ec] hover:underline"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Register;
