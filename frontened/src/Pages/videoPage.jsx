import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {getVideoById,deleteVideo,updateVideo,} from "../store/videoSlice";
import { getAllLikeOnVideo,toggleVideoLike,} from "../store/likeSlice";
import {getVideoComment,addComment,} from "../store/commentSlice";
import {getCurrentUser,addToHistory,} from "../store/authSlice";
import {toggleSubscription,subscribedChannel,userChannelSubcriber,} from "../store/subscription.Slice";



const VideoPage = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();



  const {
    subscribedChannel: subscribedStatus,
    userChannelSubscribers: subscriberData,
    loading,
  } = useSelector((state) => state.subscription);


  const { currentVideo, loading: videoLoading } = useSelector(
    (state) => state.video
  );


  const { comments = [] } = useSelector((state) => state.comment);
  const user = useSelector((state) => state.auth.user);
  const { isLiked, likeCount } = useSelector((state) => state.like);
  const channelId = currentVideo?.data?.owner?._id;
  const [newComment, setNewComment] = useState("");



  useEffect(() => {
    //console.log("Fetching video by ID:", videoId);
    dispatch(getCurrentUser());
    if (videoId) {
      dispatch(getVideoById(videoId));
      dispatch(getVideoComment(videoId));
      dispatch(addToHistory(videoId));
      dispatch(getAllLikeOnVideo(videoId));
    }
  }, [dispatch, videoId , user]);



  const handleLike = () => {
    if (!user) return alert("Please login to like the video");
    dispatch(toggleVideoLike(videoId));
  };


  const fetchSubscriptionData = () => {
    if (!channelId) return;
    dispatch(subscribedChannel(channelId));
    dispatch(userChannelSubcriber(channelId));
  };


  useEffect(() => {
    if (channelId) fetchSubscriptionData();
  }, [channelId, dispatch]);


  const handleToggleSubscribe = () => {
    if (!user) return navigate("/login");
    if (!channelId) return;
    dispatch(toggleSubscription(channelId))
      .unwrap()
      .then(fetchSubscriptionData)
      .catch((err) => console.error("toggle subscription failed", err));
  };


  const handleCommentSubmit = () => {
    if (!newComment.trim()) return;
    dispatch(addComment({ videoId, commentData: { content: newComment } }));
    setNewComment("");
  };


  const handleDeleteVideo = (videoId) => {
    if (window.confirm("Are you sure you want to delete this video?")) {
      dispatch(deleteVideo(videoId))
        .unwrap()
        .then(() => {
          alert("Video deleted successfully");
          navigate("/");
        })
        .catch((err) => console.error("Failed to delete video:", err));
    }
  };


  const handleEditVideo = (videoId) => {
    if (!videoId) return;
    navigate(`/update-video/${videoId}`);
  };


  if (videoLoading || !currentVideo) return <div>Loading...</div>;

  const videoSrc = currentVideo?.data?.videofile ?? currentVideo?.videofile;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1c1c27] text-white p-6 flex justify-center">
      <div className="w-full max-w-5xl bg-[#12121a] rounded-2xl shadow-2xl p-6 border border-[#2a2a3d]">
        

        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <video
            src={videoSrc}
            controls
            className="w-full rounded-2xl"
          />
        </div>

        <h2 className="text-2xl font-bold mt-4 text-gray-100 tracking-wide">
          {currentVideo?.title}
        </h2>
        <p className="text-gray-400 mt-2">{currentVideo.description}</p>


        <div className="flex items-center gap-4 mt-4 flex-wrap">
          <button
            onClick={handleLike}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 shadow-lg hover:shadow-[0_0_15px_rgba(99,102,241,0.7)] transition-all"
          >
            👍 {likeCount || 0}
          </button>

          {user?._id === currentVideo?.data?.owner?._id && (
            <>
              <button
                onClick={() => handleEditVideo(currentVideo?.data?._id)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-emerald-500 hover:to-green-600 shadow-md"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDeleteVideo(currentVideo?.data?._id)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-pink-600 hover:from-pink-600 hover:to-red-600 shadow-md hover:shadow-[0_0_15px_rgba(239,68,68,0.8)] transition-all"
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>


        <div className="flex items-center justify-between mt-6 border-t border-[#2a2a3d] pt-4">
          <div className="flex items-center gap-4">
            <img
              src={currentVideo?.data?.owner?.avatar}
              alt={currentVideo?.data?.owner?.username}
              className="w-14 h-14 rounded-full border-2 border-[#6C63FF]"
            />
            <div>
              <h2 className="text-lg font-semibold">
                {currentVideo?.data?.owner?.username || "Unknown Channel"}
              </h2>
              <p className="text-sm text-gray-400">
                {subscriberData?.data?.totalSubscriber ?? 0} subscribers
              </p>
            </div>
          </div>

          <button
            onClick={handleToggleSubscribe}
            disabled={loading}
            className={`ml-auto px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
              subscribedStatus?.isSubscribed
                ? "bg-gray-700 hover:bg-gray-600 text-white"
                : "bg-gradient-to-r from-[#FF3E3E] to-[#FF6A6A] hover:shadow-[0_0_15px_rgba(255,62,62,0.6)] text-white"
            }`}
          >
            {subscribedStatus?.isSubscribed ? "Unsubscribe" : "Subscribe"}
          </button>
        </div>


        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Comments</h3>

          {user ? (
            <div className="flex items-start gap-3 mb-6">
              <textarea
                className="w-full bg-[#1a1a25] border border-[#2f2f3f] rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
                rows="2"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button
                onClick={handleCommentSubmit}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#9C27B0] hover:shadow-[0_0_15px_rgba(108,99,255,0.7)]"
              >
                Post
              </button>
            </div>
          ) : (
            <p className="text-gray-400 mb-4">
              Login to post a comment
            </p>
          )}

          {comments?.length === 0 ? (
            <p className="text-gray-500">No comments yet</p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment._id}
                className="flex gap-3 mb-4 bg-[#181823] p-3 rounded-xl border border-[#2a2a3d]"
              >
                <img
                  src={comment.owner?.avatar}
                  alt={comment.owner?.username || "user"}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium text-gray-100">
                    {comment.owner?.username}
                  </p>
                  <p className="text-gray-300">{comment.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPage;
