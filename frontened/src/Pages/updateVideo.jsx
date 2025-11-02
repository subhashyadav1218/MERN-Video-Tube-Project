import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getVideoById, updateVideo, clearUpdateState } from "../store/videoSlice";
import { useNavigate, useParams } from "react-router-dom";

const UpdateVideo = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singleVideo, loading, error } = useSelector((state) => state.video);

  const [form, setForm] = useState({ title: "", description: "" });
  const [thumbPreview, setThumbPreview] = useState(null);
  const thumbnailRef = useRef(null);

  useEffect(() => {
    dispatch(getVideoById(videoId));
    return () => dispatch(clearUpdateState());
  }, [videoId, dispatch]);

  useEffect(() => {
    if (singleVideo) {
      setForm({
        title: singleVideo.title || "",
        description: singleVideo.description || "",
      });
      setThumbPreview(singleVideo.thumbnail?.url || null);
    }
  }, [singleVideo]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleThumbnailChange = () => {
    const file = thumbnailRef.current.files[0];
    if (file) setThumbPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    if (thumbnailRef.current?.files[0]) {
      formData.append("thumbnail", thumbnailRef.current.files[0]);
    }

    try {
      const token = localStorage.getItem("token");
      await dispatch(updateVideo({ videoId, data: formData, token })).unwrap();
      navigate("/");
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f0f] to-[#1c1c1c] p-6">
      <div className="w-full max-w-2xl bg-[#181818] text-gray-100 rounded-2xl shadow-xl p-8 border border-[#2a2a2a]">
        <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Update Video
        </h1>

        {loading ? (
          <p className="text-gray-400 text-center">Loading video details...</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-sm text-gray-400 block mb-1">Video Title</label>
              <input
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter your video title"
                className="w-full bg-[#121212] border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 block mb-1">Video Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter video description"
                rows={4}
                className="w-full bg-[#121212] border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Change Thumbnail (optional)
              </label>
              <input
                type="file"
                accept="image/*"
                ref={thumbnailRef}
                onChange={handleThumbnailChange}
                className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-700 transition"
              />

              {thumbPreview && (
                <img
                  src={thumbPreview}
                  alt="Thumbnail preview"
                  className="mt-4 w-40 h-24 object-cover rounded-lg border border-gray-700"
                />
              )}
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white text-lg tracking-wide transition-all ${
                loading
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] shadow-lg shadow-purple-500/40 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300"
              }`}
            >
              {loading ? "Updating..." : "Update Video"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default UpdateVideo;
