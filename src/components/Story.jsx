import PalmyImg from "../assets/Palmy.jpg";
import PalmyImg2 from "../assets/Palmy2.jpg";

function Story({ onNext }) {
  const items = [
    {
      title: "วันที่พี่ทักมาครั้งแรก 03 Nov 2025",
      text: "ตอนนั้นผมมีความสุขมากๆ ไม่คิดว่าพี่จะทักมา ผมได้แค่แอบกดใจที่โพสของพี่ 🥰",
      icon: "💌",
    },
    {
      title: "วันที่เริ่มคุยกันบ่อยขึ้น",
      text: "ยิ่งคุย ยิ่งรู้สึกว่า… เอ้อ คนนี้โคตรน่ารักเลยอะ Mindset ดีมาก มีความเป็นผู้ใหญ่ แถมเอ็นดูๆ 💗",
      icon: "💬",
    },
    {
      title: "มาถึงตอนนี้",
      text: "ทุกวันนี้ผมรู้สึกดีใจนะ ที่ได้คุยกับพี่ ถึงผมจะไม่ได้สมบูรณ์แบบเท่าไหร่ แต่ผมอยากดูแลพี่ให้ดีที่สุดเท่าที่ผมจะทำได้ 😊",
      icon: "🌟",
    },
  ];

  return (
    <div className="py-10 font-kanit relative">
      <div className="relative mb-8">
        <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-pink-200/40 via-rose-200/40 to-pink-100/40 -z-10" />
        <div className="flex justify-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-28 h-28 bg-pink-200 shadow-xl border-4 border-pink-300 overflow-hidden animate-balloon heart-photo">
              <img src={PalmyImg} alt="palmy-1" className="w-full h-full object-cover" />
            </div>
            <div className="w-[2px] h-10 bg-pink-200" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-28 h-28 bg-pink-200 shadow-xl border-4 border-pink-300 overflow-hidden animate-balloon-2 heart-photo">
              <img src={PalmyImg2} alt="palmy-2" className="w-full h-full object-cover" />
            </div>
            <div className="w-[2px] h-10 bg-pink-200" />
          </div>
        </div>
      </div>

      <div className="relative rounded-3xl bg-gradient-to-br from-pink-50 via-white to-rose-50 p-5 shadow-[0_18px_40px_rgba(244,114,182,0.25)] border border-pink-100">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-xs px-3 py-1 rounded-full bg-pink-100 text-pink-600 tracking-wide">
            OUR MOMENTS
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-center text-pink-500 mb-6">
          Little story about us
        </h2>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="relative pl-6 border-l-2 border-pink-200"
            >
              <div className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center text-xs text-pink-500 border border-pink-100">
                {idx + 1}
              </div>

              <div className="ml-2 rounded-2xl bg-white/80 border border-pink-50 px-4 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2">
                  <span className="text-base">{item.icon}</span>
                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onNext}
            className="px-7 py-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold shadow-pink-200 shadow-md transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            ต่อเลย
          </button>
        </div>
      </div>
    </div>
  );
}

export default Story;
