import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getUserHistory, clearGetUserHistoryState } from "../store/authSlice";

const UserHistory = () => {
  const dispatch = useDispatch();
  const { loading, error, history } = useSelector((state) => state.auth);
  const user = useSelector((state) => state.auth.user);
  const userId = user?._id;

  useEffect(() => {
    if (userId) {
      dispatch(getUserHistory(userId));
    }

    return () => {
      dispatch(clearGetUserHistoryState());
    };
  }, [dispatch, userId]);

  const sortedHistory = Array.isArray(history)
    ? [...history].sort((a, b) => new Date(b.watchedAt) - new Date(a.watchedAt))
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-8 
         bg-gradient-to-r from-[#6C63FF] via-[#9C27B0] to-[#6C63FF] 
         bg-clip-text text-transparent 
         drop-shadow-[0_0_8px_rgba(108,99,255,0.6)]
         hover:scale-105 transition-all duration-300 ease-in-out">
          📜 Watch History
        </h2>

        {loading && <p className="text-gray-400 text-center">Loading watch history...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}
        {!loading && !error && sortedHistory.length === 0 && (
          <p className="text-gray-400 text-center">No history found.</p>
        )}

        {!loading && !error && sortedHistory.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sortedHistory.map((item, index) => {
              const video = item.video;
              if (!video || typeof video !== "object") {
                return null;
              }

              return (
                <Link
                  key={video._id || index}
                  to={`/video/${video._id}`}
                  className="relative group rounded-2xl overflow-hidden shadow-lg 
                             bg-gradient-to-br from-[#1F1F2E] via-[#26263A] to-[#312D5A] 
                             hover:scale-105 transition-transform duration-300 border border-[#3A3A5A]
                             hover:border-[#7D5FFF] hover:shadow-[0_0_20px_#7D5FFF80]"
                >
                  {video.thumbnail && (
                    <div className="relative">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-44 object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-[#7D5FFF40] transition-all duration-500"></div>
                    </div>
                  )}

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white line-clamp-2">
                      {video.title || "Untitled Video"}
                    </h3>
                    {item.watchedAt && (
                      <p className="text-xs text-gray-400 mt-1">
                        Watched on:{" "}
                        {new Date(item.watchedAt).toLocaleDateString()}{" "}
                        {new Date(item.watchedAt).toLocaleTimeString()}
                      </p>
                    )}
                    {video.description && (
                      <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                        {video.description}
                      </p>
                    )}
                  </div>


                  <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-[#7D5FFF40] via-[#9A6BFF20] to-transparent blur-2xl"></div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserHistory;
