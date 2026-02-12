export default function Hero() {
  return (
    <>
      <div className="relative w-full h-[25vh] md:h-[35vh] overflow-hidden">
        <img
          alt="Cinematic nebula banner"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF1cuE5hOMDM3x5kayG35TGlBSp26lK-ZxsB-2Pfknfxr-ldugUvO_LV_Sff-4UQtxAK1reK0pFwv_6slwvu5KWfrzXR4N_Lrrric0AlX8nvY9Uims0kFCnRkiKy-0kQ8Mg7w2mPHO2zlX7rxI8L-2Pi5YDaB7IjIIfjw8sQ4CuQOG35I3Ogs6lw4LqM9ulWB-EiU2XL1HOCNrJz-AoAbE0qgCGeMLjsyWmJTcCZYKTVl5M_p-433GG55YtJUZc2EgbBw2R7u_xF0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 pt-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">Cosmos Shorts</h1>
            <p className="text-white/60 font-medium text-lg">@CosmosShorts • 4.2M subscribers • 156 videos</p>
            <p className="text-white/40 text-base mt-4 max-w-2xl">
              Exploring the infinite wonders of our universe through stunning NASA imagery and celestial data. Join the journey.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-2.5 px-8 rounded-full transition-colors">
              Subscribe
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full">
              <span className="material-icons">notifications_active</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
