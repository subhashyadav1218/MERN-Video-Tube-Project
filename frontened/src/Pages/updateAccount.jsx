import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateAccountDetails,clearUpdateAccountState,} from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error, updateAccountDetails: updateSuccess } =
    useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    avatar: null,
    coverImage: null,
  });

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData({
        fullname: user.fullname || "",
        email: user.email || "",
        avatar: null,
        coverImage: null,
      });
      setAvatarPreview(user.avatar || null);
      setCoverPreview(user.coverImage || null);
    }
  }, [user]);

  useEffect(() => {
    if (updateSuccess) {
      navigate(`/channel/${user.username}`);
      dispatch(clearUpdateAccountState());
    }
  }, [updateSuccess, navigate, dispatch]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
      if (name === "avatar") setAvatarPreview(URL.createObjectURL(files[0]));
      if (name === "coverImage") setCoverPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("fullname", formData.fullname);
    data.append("email", formData.email);
    if (formData.avatar) data.append("avatar", formData.avatar);
    if (formData.coverImage) data.append("coverImage", formData.coverImage);
    dispatch(updateAccountDetails(data));
  };

  const handleClear = () => {
    dispatch(clearUpdateAccountState());
    setFormData((prev) => ({ ...prev, avatar: null, coverImage: null }));
    setAvatarPreview(user?.avatar || null);
    setCoverPreview(user?.coverImage || null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#242424] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-3xl bg-[#1e1e1e]/80 backdrop-blur-xl border border-[#333] rounded-3xl shadow-[0_0_40px_rgba(108,99,255,0.2)] p-10">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] mb-10 text-center drop-shadow-[0_0_15px_rgba(108,99,255,0.4)]">
          Update Profile
        </h2>

        {error && <p className="text-red-400 text-center mb-4">{error}</p>}
        {updateSuccess && (
          <div className="text-green-400 text-center mb-4">
            Profile updated successfully!
            <button
              type="button"
              onClick={handleClear}
              className="ml-2 text-indigo-400 underline"
            >
              Clear
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Cover Image
            </label>
            <div className="flex items-center gap-6">
              <div className="w-48 h-28 bg-[#2a2a2a] rounded-xl overflow-hidden shadow-inner border border-[#444]">
                {coverPreview && (
                  <img
                    src={coverPreview}
                    alt="Cover Preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <input
                type="file"
                name="coverImage"
                accept="image/*"
                onChange={handleChange}
                className="block text-sm text-gray-400 file:py-2 file:px-5 file:bg-gradient-to-r file:from-[#6C63FF] file:to-[#9C27B0] file:text-white file:rounded-xl file:border-0 file:font-semibold hover:file:opacity-90 transition cursor-pointer"
              />
            </div>
          </div>


          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Avatar
            </label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-[#2a2a2a] border border-[#444] shadow-md">
                {avatarPreview && (
                  <img
                    src={avatarPreview}
                    alt="Avatar Preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <input
                type="file"
                name="avatar"
                accept="image/*"
                onChange={handleChange}
                className="block text-sm text-gray-400 file:py-2 file:px-5 file:bg-gradient-to-r file:from-[#6C63FF] file:to-[#9C27B0] file:text-white file:rounded-xl file:border-0 file:font-semibold hover:file:opacity-90 transition cursor-pointer"
              />
            </div>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 bg-[#2a2a2a] text-gray-100 border border-[#444] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF] shadow-[inset_0_0_10px_rgba(108,99,255,0.2)]"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-3 bg-[#2a2a2a] text-gray-100 border border-[#444] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF] shadow-[inset_0_0_10px_rgba(108,99,255,0.2)]"
              required
            />
          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-[0_0_20px_rgba(108,99,255,0.6)] hover:shadow-[0_0_30px_rgba(108,99,255,0.8)] transition-all duration-300 ease-in-out"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
