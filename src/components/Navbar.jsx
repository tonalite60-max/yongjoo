export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-primary/10 px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/5 rounded-full">
          <span className="material-icons text-white">menu</span>
        </button>
        <div className="flex items-center gap-1">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="material-icons text-white text-xl">play_arrow</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Cosmos<span className="text-primary">Shorts</span>
          </span>
        </div>
      </div>
      <div className="hidden md:flex items-center flex-1 max-w-2xl px-8">
        <div className="flex w-full">
          <input
            className="w-full bg-background-dark border border-primary/20 rounded-l-full px-6 py-2 focus:outline-none focus:border-primary text-white placeholder-white/40"
            placeholder="Search the cosmos..."
            type="text"
          />
          <button className="bg-white/5 border border-l-0 border-primary/20 px-5 rounded-r-full hover:bg-white/10">
            <span className="material-icons text-white/70">search</span>
          </button>
        </div>
        <button className="ml-4 p-2 bg-white/5 rounded-full hover:bg-white/10">
          <span className="material-icons text-white">mic</span>
        </button>
      </div>
      <div className="flex items-center gap-2 md:gap-5">
        <button className="hidden sm:flex items-center p-2 hover:bg-white/5 rounded-full">
          <span className="material-icons text-white">videocam</span>
        </button>
        <button className="p-2 hover:bg-white/5 rounded-full">
          <span className="material-icons text-white">notifications</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary overflow-hidden">
          <img
            alt="Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg4sRNAwmBrNNSX8-lv1zLZg6ddwQNCILHpw4B-UUOGrZPoMFnCcSsBh2kKw9oNmb6Vnc1FXfl4CGklfB_O0nTsQ2cfAy9iokljR-wevZKjxbGeO1yktOgc0Qlu8XzwLQTT7japngKVmBGLg80GRrObQCATPgFA92t2Al_3X0xzXPyf_5TV4rb8NSgsCkDIcTo4cZAZpAAZIyfv_t-81OM7NejSe0z9RG8NNRWIZrTt-jXMAfGywbNldaPZLNlDD0CWnU37OwLXV0"
          />
        </div>
      </div>
    </nav>
  );
}
