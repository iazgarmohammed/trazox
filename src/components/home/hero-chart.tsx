
export function HeroChart() {
  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    </div>
  );
}
