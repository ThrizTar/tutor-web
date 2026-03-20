"use client";

interface VideoPlayerProps {
  youtubeId: string;
  title: string;
}

export default function VideoPlayer({ youtubeId, title }: VideoPlayerProps) {
  return (
    <div
      className="rounded-2xl overflow-hidden shadow-2xl"
      style={{
        border: "1px solid rgba(108, 99, 255, 0.2)",
        boxShadow: "0 0 40px rgba(108,99,255,0.1)",
      }}
    >
      {/* 16:9 Aspect Ratio */}
      <div className="relative" style={{ paddingBottom: "56.25%" }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
