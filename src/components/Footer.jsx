export default function Footer() {
  return (
    <footer className="mt-20 py-12 border-t border-white/5 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary/40 rounded flex items-center justify-center">
            <span className="material-icons text-white text-sm">play_arrow</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-white/50">Cosmos Shorts</span>
        </div>
        <div className="flex gap-8 text-white/40 text-sm font-medium">
          <a className="hover:text-primary transition-colors" href="#">About</a>
          <a className="hover:text-primary transition-colors" href="#">Copyright</a>
          <a className="hover:text-primary transition-colors" href="#">Contact</a>
          <a className="hover:text-primary transition-colors" href="#">Terms</a>
          <a className="hover:text-primary transition-colors" href="#">Privacy</a>
        </div>
        <div className="text-white/20 text-xs italic">
          All footage sourced from NASA Open Archives.
        </div>
      </div>
    </footer>
  );
}
