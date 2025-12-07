function Result({ answer }) {
  const isYes = answer === "yes";

  return (
    <div className="py-10 text-center font-kanit relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="floating-heart absolute text-pink-400"
            style={{
              left: `${Math.random() * 90}%`,
              animationDelay: `${Math.random() * 4}s`,
              fontSize: `${20 + Math.random() * 20}px`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div
        className={`inline-block px-8 py-6 rounded-3xl shadow-xl backdrop-blur-md 
        ${isYes ? "bg-white/90 border border-pink-200" : "bg-white/90 border border-slate-200"}`}
      >
        {isYes ? (
          <>
            <h2 className="text-2xl font-bold text-pink-500 mb-3">
              ขอบคุณที่ตอบว่า "ตกลง" นะ 💗
            </h2>
            <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
              ขอบคุณที่ยอมให้ผมได้เข้าไปอยู่ในชีวิตของพี่ จากนี้ไป
              <br />
              "ผมสัญญาว่าจะพยายามดูแลและอยู่ข้าง ๆ พี่ให้ดีที่สุด"
            </p>
            <p className="mt-5 text-xs text-slate-500">
              แอบแคปหน้าจอนี้เก็บไว้เป็นความทรงจำด้วยก็ได้นะ 
            </p>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              ไม่เป็นไรเลยน้า
            </h2>
            <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
              ต่อให้คำตอบตอนนี้ยังไม่ใช่ "ตกลง"
              <br />
              แค่ได้มีเธออยู่ในชีวิตแบบนี้ เราก็ดีใจมากแล้ว 🙂
            </p>
            <p className="mt-4 text-xs text-slate-500">
              เราจะยังอยู่ตรงนี้เหมือนเดิม ไม่รีบ ไม่เร่ง ไม่กดดันเธอหรอกนะ
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Result;
