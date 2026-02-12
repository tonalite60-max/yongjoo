export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 bottom-0 w-20 hidden lg:flex flex-col items-center py-4 gap-6 bg-background-dark border-r border-primary/5">
      <div className="flex flex-col items-center gap-1 text-[10px] text-white/70 cursor-pointer hover:text-white transition-colors">
        <span className="material-icons text-white">home</span>
        Home
      </div>
      <div className="flex flex-col items-center gap-1 text-[10px] text-white/70 cursor-pointer hover:text-white transition-colors">
        <span className="material-icons text-white">explore</span>
        Explore
      </div>
      <div className="flex flex-col items-center gap-1 text-[10px] text-primary cursor-pointer hover:text-white transition-colors">
        <span className="material-icons">bolt</span>
        Shorts
      </div>
      <div className="flex flex-col items-center gap-1 text-[10px] text-white/70 cursor-pointer hover:text-white transition-colors">
        <span className="material-icons text-white">subscriptions</span>
        Subs
      </div>
      <div className="flex flex-col items-center gap-1 text-[10px] text-white/70 mt-auto cursor-pointer hover:text-white transition-colors">
        <span className="material-icons text-white">video_library</span>
        Library
      </div>
    </aside>
  );
}
