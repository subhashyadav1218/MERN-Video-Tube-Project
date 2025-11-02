import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getChannelProfile, clearGetChannelProfileState } from "../store/authSlice";
import { useNavigate, useParams, Link } from "react-router-dom";

const ChannelProfile = () => {
  const { username } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, channelProfile: channelData } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (!username) {
      navigate("/");
    } else {
      dispatch(getChannelProfile(username));
    }
    return () => {
      dispatch(clearGetChannelProfileState());
    };
  }, [dispatch, username, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D0D14] via-[#1A1A24] to-[#2A2254] text-white">

     {channelData?.coverimage && (
  <div className="w-full h-48 bg-gray-200 relative">
    <img
      src={channelData.coverimage}
      alt="Cover"
      className="w-full h-full object-cover opacity-90"
    />

    {channelData.avatar && (
      <div className="absolute -bottom-12 left-6 w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg ">
        <img
          src={channelData.avatar}
          alt="Avatar"
          className="w-full h-full object-cover"
        />
      </div>
    )}
  </div>

)}
      <div className="max-w-5xl mx-auto px-6 pt-24">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

          <div>
            <h1 className="text-3xl font-extrabold tracking-wide drop-shadow-[0_2px_6px_rgba(255,255,255,0.15)]">
              {channelData?.username}
            </h1>
            <p className="text-sm text-gray-300 mt-2">
              <span className="font-semibold text-[#9C8BFF]">Full Name:</span>{" "}
              {channelData?.fullname}
            </p>
            <p className="text-sm text-gray-300 mt-1">
              <span className="font-semibold text-[#9C8BFF]">Email:</span>{" "}
              {channelData?.email}
            </p>
          </div>


          <div>
            <Link
              to="/update-account-details"
              className="px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] shadow-lg shadow-purple-500/40 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300"
            >
              Update Account
            </Link>
          </div>
        </div>


        <div className="flex flex-wrap gap-6 mt-10">
          <div className="flex-1 text-center bg-gradient-to-r from-[#1E1E2E] to-[#2D1B69] rounded-xl p-6 shadow-lg shadow-indigo-900/40 hover:shadow-purple-600/60 transform hover:scale-105 transition-all duration-300 min-w-[150px]">
            <h2 className="text-2xl font-bold">{channelData?.subscriberCount || 0}</h2>
            <p className="text-gray-300 mt-1">Subscribers</p>
          </div>

          <div className="flex-1 text-center bg-gradient-to-r from-[#1E1E2E] to-[#2D1B69] rounded-xl p-6 shadow-lg shadow-indigo-900/40 hover:shadow-purple-600/60 transform hover:scale-105 transition-all duration-300 min-w-[150px]">
            <h2 className="text-2xl font-bold">{channelData?.subscribedToCount || 0}</h2>
            <p className="text-gray-300 mt-1">Subscribed To</p>
          </div>
        </div>


        <div className="mt-12">
          <h2 className="text-xl font-semibold text-[#9C8BFF] mb-4">
            Subscribed Channels
          </h2>

          {channelData?.subscribedChannels?.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {channelData.subscribedChannels.map((sub) => (
                <div
                  key={sub._id}
                  className="bg-[#1B1B2F] hover:bg-[#2A2254] rounded-xl shadow-md hover:shadow-lg transition-all p-4 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-purple-400">
                    <img
                      src={sub.avatar}
                      alt={sub.username}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {sub.username}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {sub.subscriberCount} subscribers
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 italic">No Subscribed Channels Found</p>
          )}
        </div>


        {loading && (
          <p className="text-gray-400 mt-8 text-center animate-pulse">
            Loading profile...
          </p>
        )}
        {error && (
          <p className="text-red-500 mt-8 text-center font-semibold">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChannelProfile;
