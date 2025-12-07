function Landing({ onStart }) {
  return (
    <div className="text-center py-10 font-pattaya">
      <p className="text-lg text-slate-500 mb-3 font-kanit">
        Dear{" "}
        <span className="text-pink-500 font-kanit font-semibold text-2xl drop-shadow-[0_0_6px_rgba(255,128,170,0.35)]">
          P Palmy
        </span>
      </p>

      <h2 className="text-m sm:text-3xl text-slate-800 font-kanit">
        วันนี้ผมอยากเล่าอะไรบางอย่างให้พี่ฟังหน่อย
      </h2>

      <p className="mt-3 text-base text-slate-600 max-w-md mx-auto font-kanit">
        ไม่ต้องเครียดน้า แค่เลื่อนต่อไปเรื่อย ๆ เหมือนอ่านสตอรี่ของผมเฉย ๆ
      </p>

      <button
        onClick={onStart}
        className="mt-8 px-8 py-3 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-semibold text-sm shadow-lg shadow-pink-300/60 transition-transform hover:-translate-y-0.5 font-kanit"
      >
        เริ่มเลย
      </button>
    </div>
  );
}

export default Landing;
