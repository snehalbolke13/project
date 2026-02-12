import { useRouter } from "next/router";

const VideoInfo = ({ video }: any) => {
  const router = useRouter();

  return (
    <div
      className="cursor-pointer"
      onClick={() => router.push(`/watch/${video._id}`)}
    >
      <img
        src={video.thumbnail}
        className="w-full aspect-video object-cover rounded-xl bg-black"
      />

      <div className="mt-2">
        <h3 className="text-sm font-semibold line-clamp-2">
          {video.videotitle}
        </h3>
        <p className="text-xs text-gray-600">
          {video.channel}
        </p>
        <p className="text-xs text-gray-500">
          {video.views.toLocaleString()} views
        </p>
      </div>
    </div>
  );
};

export default VideoInfo;