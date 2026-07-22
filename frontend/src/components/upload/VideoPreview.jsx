function VideoPreview({ preview }) {
  if (!preview) return null;

  return (
    <div className="bg-[#111827] rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-bold text-white mb-4">
        Video Preview
      </h2>

      <video
        controls
        src={preview}
        className="w-full rounded-xl border border-gray-700"
      />

    </div>
  );
}

export default VideoPreview;
