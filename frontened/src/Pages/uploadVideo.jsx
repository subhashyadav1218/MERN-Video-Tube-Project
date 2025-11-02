import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { publishVideo, clearUploadState } from "../store/videoSlice";
import { useNavigate } from "react-router-dom";
import { Upload, ImageIcon, VideoIcon } from "lucide-react";

const UploadVideo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.video);

  const [form, setForm] = useState({ title: "", description: "" });
  const [thumbPreview, setThumbPreview] = useState(null);
  const [videoName, setVideoName] = useState("");

  const videoRef = useRef(null);
  const thumbRef = useRef(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleThumbnailPreview = () => {
    const file = thumbRef.current.files[0];
    if (file) setThumbPreview(URL.createObjectURL(file));
  };

  const handleVideoSelect = () => {
    const file = videoRef.current.files[0];
    if (file) setVideoName(file.name);
  };

  const validateForm = () => {
    const { title, description } = form;
    return (
      title.trim() &&
      description.trim() &&
      videoRef.current.files[0] &&
      thumbRef.current.files[0]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert("All fields are required.");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    formData.append("videofile", videoRef.current.files[0]);
    formData.append("thumbnail", thumbRef.current.files[0]);

    try {
      await dispatch(publishVideo(formData)).unwrap();
      navigate("/");
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  useEffect(() => {
    return () => {
      dispatch(clearUploadState());
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] flex justify-center items-center py-10 px-4">
      <div className="from-[#0D0D14] via-[#1A1A24] to-[#2A2254] shadow-2xl rounded-2xl p-8 w-full max-w-3xl border border-slate-200">
        <h1 className="text-4xl font-extrabold text-center mb-8 
            bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF] 
            bg-clip-text text-transparent 
            drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
            hover:scale-105 transition-all duration-300 ease-in-out">
          Upload Your Video
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter video title"
            className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />


          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Write video description"
            rows={4}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />


          <div
            onClick={() => videoRef.current.click()}
            className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center hover:border-blue-500 hover:bg-slate-50 transition cursor-pointer flex flex-col items-center justify-center"
          >
            <VideoIcon className="w-10 h-10 text-blue-500 mb-3" />
            <p className="text-gray-600 text-sm mb-1">
              {videoName ? videoName : "Click or drag to upload video file"}
            </p>
            <p className="text-xs text-gray-400">(MP4, MOV, AVI accepted)</p>
            <input
              type="file"
              accept="video/*"
              ref={videoRef}
              onChange={handleVideoSelect}
              className="hidden"
            />
          </div>


          <div
            onClick={() => thumbRef.current.click()}
            className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center hover:border-blue-500 hover:bg-slate-50 transition cursor-pointer flex flex-col items-center justify-center relative"
          >
            <ImageIcon className="w-10 h-10 text-blue-500 mb-3" />
            <p className="text-gray-600 text-sm mb-1">
              {thumbPreview ? "Thumbnail selected" : "Click or drag to upload thumbnail"}
            </p>
            <p className="text-xs text-gray-400">(PNG, JPG, JPEG accepted)</p>
            <input
              type="file"
              accept="image/*"
              ref={thumbRef}
              onChange={handleThumbnailPreview}
              className="hidden"
            />

            {thumbPreview && (
              <img
                src={thumbPreview}
                alt="Thumbnail Preview"
                className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-30"
              />
            )}
          </div>


          {error && <p className="text-red-500 text-sm text-center">{error}</p>}


          <button
           type="submit"
           disabled={loading}
           className={`w-full px-6 py-2 rounded-xl text-white font-semibold transition-all duration-300 ease-in-out shadow-lg ${
            loading
           ? "bg-gray-400 cursor-not-allowed"
           : "bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] hover:shadow-[0_0_20px_rgba(108,99,255,0.6)]"
  }`}
>
  {loading ? "Uploading..." : "Upload Video"}
</button>

        </form>
      </div>
    </div>
  );
};

export default UploadVideo;
