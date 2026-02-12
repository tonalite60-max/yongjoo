const highlights = [
  {
    title: "Deep Field Ultra HD",
    meta: "12 videos • Updated today",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeCH-mQcTmG8s8oVzHMp7REqQ88dY9Kl_iKhYsm1Axjx4vyDR0CG_St5L0IMSfzmJEGdlgSCAsQLx_dG3uQiUQUqKC9Wy5FHYGz70y7j6_sc7FpWn-OZIRy6JkMiV8dLEDvhNgrPXGQVRdDKhlmG-XsmOGs-ZaKNGnx72MRt-c9Vt8CaFdQ-wyjkiZ3jRwHfu1K5UdKSi7ghaiOvknSOvT0V8uaOnUjQfU8luJGfgtRZhspJODIBV--TQzT86gq-WiaaZchQe1IDk"
  },
  {
    title: "Nebula Birthplaces",
    meta: "8 videos • Updated yesterday",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBbUVHDgRhYS7a4-x1QpiADn6POuCje4kLKiGmusNdNGrFbdp70MpSOVtO-eNrpDxPHtlWXD343g_Vaglb8vhWu8ykUTf7snIo0hrZLyGmnZ0xwybMoFNV2oc6Oqin5yBcl8ptAqHECcsfmY1Urk5BSmvjQgsMyaBKSYTcR4IBMoUQOIiyw8L1-XdtQqktFEXcSXRBGDfvXa0kp2i9GZSpnjDXDTglyyZhDbRIGNHhp8HMnlti8c02sOf1kR0XCsLlVeM7kmU8ZGo"
  },
  {
    title: "Gas Giant Exploration",
    meta: "15 videos • Updated last week",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqIx-IV-zlg9w3O5CuZ4ZCG4NhmEMK6H5kPsCgglHVylBMtwsO9fmWx5kt6jlENhUf-l6EJbGcc7yQuTwS4dGEWuSxZ03a47qGPHFVebVoKHoo58rtc_ZwZGgIczpp6m4QCabi1-EnMOYIf0_9NE2PIwa-JXEkSFSPTZIF95eLwknIW8YS37Ba4z9JvVc_G26xvGdyJ5CwH0pFCMh5zpa5ZAylNgmm9jyamQOEklDJECByHMxxys6RJNjlRWD01C9DDIW3DivQisg"
  }
];

export default function Highlights() {
  return (
    <section className="py-10 border-t border-white/5">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">James Webb Highlights</h2>
        <button className="text-primary font-semibold text-sm hover:underline">View all</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((item, index) => (
          <div key={index} className="bg-white/5 border border-white/5 rounded-xl p-4 flex gap-4 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="w-32 h-20 bg-background-dark rounded-lg overflow-hidden shrink-0">
              <img
                alt={item.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                src={item.image}
              />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
              <p className="text-white/40 text-xs">{item.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
