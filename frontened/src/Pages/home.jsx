import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import VideoCard from "../components/videoCard";
import { Loader } from "../components/loader";
import { getAllVideos } from "../store/videoSlice";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { videos, loading, error, hasMore } = useSelector((state) => state.video);
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    dispatch(getAllVideos({ page }));
  }, [dispatch, page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.scrollHeight
      ) {
        if (!loading && hasMore) {
          setPage((prev) => prev + 1);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  const handleVideoClick = (videoId) => {
    if (!isLoggedIn) navigate("/login");
    else navigate(`/video/${videoId}`);
  };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] ">

      <nav className="bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] shadow-md fixed w-full top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            <div className="flex items-center space-x-2">
              <img
                src="https://dynamic.design.com/asset/logo/891e0078-356d-4ee2-958d-7f99942cb864/logo-search-grid-2x?logoTemplateVersion=1&v=638904330532930000&text=VideoTube&layout=auto&colorpalette=purple"
                alt="VideoTube"
                className="h-11 sm:h-15"
              />
              <h1 className="text-base sm:text-lg font-semibold text-white ">
                Video Tube
              </h1>
            </div>


  <div className="w-full px-3 sm:px-0">
  <div className="flex items-center w-full sm:max-w-md mx-auto bg-[#1A1A24] rounded-full px-3 py-1.5 shadow-inner focus-within:ring-2 focus-within:ring-[#6C63FF] transition-all duration-300 overflow-hidden">
    <input
      type="text"
      placeholder="Search"
      className="flex-1 w-0 bg-transparent text-white placeholder-gray-400 focus:outline-none text-sm px-2 min-w-0"
    />
    <button className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] rounded-full hover:scale-105 hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-[0_0_8px_rgba(108,99,255,0.5)] transition-all duration-300 shrink-0">
      🔍
    </button>
  </div>
</div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-gray-700 focus:outline-none"
              >
                {menuOpen ? "✖️" : "☰"}
              </button>
            </div>


            <div className="hidden md:flex items-center gap-x-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/register"
                    className="px-5 py-2 mr-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-[0_0_8px_rgba(108,99,255,0.5)] transition-all duration-300"
                  >
                    Register
                  </Link>
                  <Link
                    to="/login"
                    className="px-5 py-2 mr-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-[0_0_8px_rgba(108,99,255,0.5)] transition-all duration-300"
                  >
                    Login
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/upload"
                    className="px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-violet-500 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/60 hover:scale-105 transition-all duration-300"
                  >
                    Upload
                  </Link>
                  <Link
                    to="/history"
                    className="px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/60 hover:scale-105 transition-all duration-300"
                  >
                    History
                  </Link>
                  <Link
                    to={`/channel/${user.username}`}
                    className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-md cursor-pointer hover:scale-105 transition-transform"
                  >
                    <img
                      src={user.avatar}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>


        {menuOpen && (
          <div className="md:hidden bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] border-t border-gray-200">
            <div className="flex flex-col items-center space-y-3 py-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/register"
                    className="w-3/4 rounded-xl text-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-lg hover:shadow-[0_0_20px_rgba(108,99,255,0.6)] transition-all duration-300 ease-in-out"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </Link>
                  <Link
                    to="/login"
                    className="w-3/4 rounded-xl text-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-lg hover:shadow-[0_0_20px_rgba(108,99,255,0.6)] transition-all duration-300 ease-in-out"
                    onClick={() => setMenuOpen(false)}
                  >
                    Log in
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/upload"
                    className="w-3/4 text-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-lg hover:shadow-[0_0_20px_rgba(108,99,255,0.6)] transition-all duration-300 ease-in-out"
                    onClick={() => setMenuOpen(false)}
                  >
                    Upload
                  </Link>
                  <Link
                    to="/history"
                    className="w-3/4 text-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#6C63FF] shadow-lg hover:shadow-[0_0_20px_rgba(108,99,255,0.6)] transition-all duration-300 ease-in-out"
                    onClick={() => setMenuOpen(false)}
                  >
                    History
                  </Link>
                  <Link
                    to={`/channel/${user.username}`}
                    className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-md cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setMenuOpen(false)}
                  >
                    <img
                      src={user.avatar}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
        {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : !videos || videos.length === 0 ? (
          <p className="text-gray-600 text-center">No videos found</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {videos.map((video) => (
              <div
                key={video._id}
                onClick={() => handleVideoClick(video._id)}
                className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
