import { useState } from "react";

function Ask({ onYes }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const moveButton = () => {
    const randomX = (Math.random() - 0.5) * 260;
    const randomY = (Math.random() - 0.5) * 120;
    setOffset({ x: randomX, y: randomY });
  };

  const handleHoverThink = () => {
    if (window.innerWidth >= 640) {
      moveButton();
    }
  };

  const handleTouchThink = (e) => {
    if (window.innerWidth < 640) {
      e.preventDefault();
      e.stopPropagation();
      moveButton();
    }
  };

  return (
    <div className="py-10 text-center font-kanit relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="animate-pulse absolute top-10 left-10 text-pink-300 text-4xl">✨</div>
        <div className="animate-bounce absolute top-20 right-14 text-rose-300 text-4xl">✨</div>
        <div className="animate-ping absolute bottom-16 left-1/2 text-pink-200 text-2xl">✨</div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 leading-relaxed drop-shadow-[0_0_6px_rgba(255,150,200,0.4)]">
        มีคำถามสุดท้ายอยากให้พี่ช่วยตอบหน่อย
      </h2>

      <p className="text-sm text-slate-500 mt-2 mb-6">
        เป็นแฟนกันนะ
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center relative">
        <button
          onClick={onYes}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 
                     text-white font-semibold text-base shadow-lg shadow-pink-300/50 
                     transition-all duration-300 hover:shadow-xl hover:-translate-y-1 
                     active:scale-95"
        >
          ตกลงค่ะ
        </button>

        <button
          onMouseEnter={handleHoverThink}
          onTouchStart={handleTouchThink}
          onClick={handleTouchThink}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            transition: "transform 0.18s ease-out",
          }}
          className="px-8 py-3 rounded-full bg-slate-100 text-slate-600 font-semibold 
                     text-base border border-slate-200 shadow-md hover:bg-slate-200"
        >
          ขอคิดก่อนนิดนึง
        </button>
      </div>
    </div>
  );
}

export default Ask;
