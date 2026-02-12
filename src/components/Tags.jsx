export default function Tags() {
  const tags = [
    { name: "Home", active: false },
    { name: "Videos", active: false },
    { name: "Shorts", active: true },
    { name: "Live", active: false },
    { name: "Playlists", active: false },
    { name: "Community", active: false },
  ];

  return (
    <div className="mt-12 border-b border-white/10 flex gap-8 overflow-x-auto no-scrollbar">
      {tags.map((tag) => (
        <button
          key={tag.name}
          className={`pb-4 transition-colors font-medium whitespace-nowrap ${
            tag.active
              ? "text-white border-b-2 border-primary font-bold"
              : "text-white/60 hover:text-white"
          }`}
        >
          {tag.name}
        </button>
      ))}
    </div>
  );
}
