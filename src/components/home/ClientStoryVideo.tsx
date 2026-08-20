"use client";

export function ClientStoryVideo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <video
        src="/client-story-video.mp4"
        controls
        autoPlay
        muted
        playsInline
        className="h-full w-full object-cover"
      />
    </div>
  );
}