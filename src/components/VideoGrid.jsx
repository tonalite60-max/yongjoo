const videos = [
  {
    title: "Can We Live on Mars? Exploring the Surface in 4K",
    views: "1.2M views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFtDAk5O3G1NPmETl4bjSQXNy3ggFjagfkLcfZ6oJ23mk81tJiwYgGc8lUuI3g9NQvzNbNoD6iM7eOv-MrlEQ5txSjf26g7B2CKjB9cwTtYMYERFqxxnKNpvrT4fK5Hz3IO60lCDg4zO7Iz80K_YE__JpOgb6X7a95IN1MR1FqJx2dRTfHSRgnABsIiAU6ffKcO-TmTgBZ9mBJ8SyenR2vZUu7JNGU6CoVX_XArIFN45FSCr1nE-SsxhzKaQu_82HOFjN792XUO00"
  },
  {
    title: "The Mystery of the Great Attractor Revealed",
    views: "845K views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxYwmeD-LbyQEkVV58dXEbZZGqVuLmVnRgkPCRCFkXyLEVE6s7yQI6tbDpr0zNX5kdBU5yTcBHoEpJ89r2luKF4rvB9t-HARhQGOqJVmFHx1DG44wgyYKLBtPoYeEx4sdCeEaIpnVGDdU8A7Dwkj4C31Jvc8wYdXHq25PgGL1Mhyw3ZDXyj8ycj3G1E41sT_ensXTUtdK_Mt5Wj6cBh6nnfY-1sNUh26OxnPJbG5xYgt7CqKaQH6Pb_ovv19U5s6Wr5JYzqtHGSHA"
  },
  {
    title: "What Happens Inside a Black Hole?",
    views: "2.1M views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYPfYy_VowhEZ8Py-vAAHkclautgy8-4I1VO99Ss_YWoUZY9rO1qeHZsi205VaitgiS7m5uartPWHnY_Azwf_K6j1DnFDMF2_RYPc7IQmgY_SS6QpGOWB82P-LudxsU6tE6KKYWd121i-NlrDL-BQyMeve1ZqC_9eWR87Uc-AHeJhMPpWkHpl42IcmUDZp2xtYUGVIUJYOjEJCk1ix24bz89CM3vc2skclLfzfSeHgH7D2ckeFRWPduqq60X8eQ2H4-XNMazXcGEA"
  },
  {
    title: "Earth from Above: 24 Hours in 60 Seconds",
    views: "530K views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDo1jDFrFnT4lXyN_HoWMhIS4x3bDHomtmSW80nCe5U7Zifbtj13Zgsl9N7618m2aAEPBnjgJOh7nTzA6KYlvPp53xErLr5pvJAzom9NMaLOHOQfcNUBCjb9nRSudVWFg3C06vd9O5SxOFTUh6xzVdJOUpFoI89DXSclUmwK8ozPleJe8HBdAvVPP60ZxfYaALZtjHBGLl69keIQFVHwc9QJhkxDDoYA1m7fCimvUglXMPR5s9jvU8yuKJ9YBxdDw_00nyb5LGa_iM"
  },
  {
    title: "Solar Flares: The Sun's Most Violent Events",
    views: "3.5M views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBenwnLC53kfR6D6BAoWh03xMphKZW80_4b28eUSLeI8NVf488x9zX8eMCkoWofAIgKfoS1DdrbrIH-8dO6IRufB8LD4G1hLq6NTZ-39oIv-O0aYUvcDOc4UDztqFnHPr5HESJ-9rEvTG95p8QsqgoyjdzuR-O6R_5tx8aXWL4ZGxn5RNMcqHtAVDOt99YaZc32-hSy2UbfvLqn3CIUwwmwy3IBUvXF6y2m0An5zncVehhEK5Cqw5eislpEuK7oEfsGBxDRoPJSb5c"
  },
  {
    title: "Loneliest Human in History? Space Facts",
    views: "1.7M views",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBq8gZqCPnS8OIq2epzAUp9iIGNRvtVanTCwo_EsjU_PiY1zeMyclJWe7xVmOraDGrJjSzIgP-xrMTKrD8TDpt72wRceCBKgXml-AVUFXjC_g2QO_TgrkV7z1zMi60PO0jsZSVclZL4R6pXqDENyyzLMoRqXeJBgs3sjwcRXflImBxpRYcxZ0Fk_-bnQ8PeJtR-iD0hdxkq-q1v95UClJNUOpQhINs05242a1GilGHr15adrKgykCLtW0nALe8x2PkIP_fIRyK2uw"
  }
];

export default function VideoGrid() {
  return (
    <section className="py-10">
      <div className="flex items-center gap-2 mb-8">
        <span className="material-icons text-primary">bolt</span>
        <h2 className="text-2xl font-bold text-white tracking-tight">Latest Shorts</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {videos.map((video, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="aspect-shorts rounded-xl overflow-hidden relative border border-white/5 bg-white/5 transition-transform duration-300 group-hover:scale-[1.02] group-hover:shadow-[0_0_20px_rgba(19,55,236,0.3)]">
              <img
                alt={video.title}
                className="w-full h-full object-cover"
                src={video.image}
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white font-medium text-sm drop-shadow-md">
                <span className="material-icons text-xs">play_arrow</span>
                {video.views}
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-white text-sm font-semibold line-clamp-2 leading-tight">
                {video.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-2 px-10 rounded-full border border-white/10 transition-all">
          Show more
          <span className="material-icons">expand_more</span>
        </button>
      </div>
    </section>
  );
}
