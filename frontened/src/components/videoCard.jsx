import { Link } from "react-router-dom";


const VideoCard = ({ video }) => {
  return (
    <Link
      to={`/video/${video._id}`}
      className="flex flex-col space-y-3 cursor-pointer group 
      bg-gradient-to-br from-[#141420] via-[#1C1C2A] to-[#0E0E18] 
      backdrop-blur-md border border-[#2E2E3F]/80 
      rounded-2xl overflow-hidden 
      shadow-[0_4px_25px_rgba(0,0,0,0.6)] 
      hover:shadow-[0_0_25px_rgba(124,77,255,0.5)] 
      hover:-translate-y-1.5 transition-all duration-500"
    >

      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img
          src={video.thumbnail || "/placeholder.jpg"}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black/75 text-white px-2 py-0.5 rounded text-[11px] font-medium">
            {video.duration}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all duration-500">
          <div className="opacity-0 group-hover:opacity-100 text-white text-3xl transition-opacity duration-500">
            ▶️
          </div>
        </div>
      </div>


      <div className="flex items-start space-x-3 px-4 pb-4">
        <img
          src={video.owner?.avatar || "/placeholder-avatar.jpg"}
          alt={video.owner?.username || "Unknown Channel"}
          className="w-10 h-10 rounded-full border-2 border-[#6C63FF]/70 shadow-[0_0_10px_rgba(108,99,255,0.5)]"
        />
        <div className="flex flex-col min-w-0">
          <h3 className="font-semibold text-gray-100 line-clamp-2 text-sm hover:text-[#A175FF] transition-colors duration-300">
            {video.title}
          </h3>
          <p className="text-gray-400 text-xs mt-1">{video.owner?.username}</p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
