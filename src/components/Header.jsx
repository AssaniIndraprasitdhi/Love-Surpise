function Header({ step }) {
  const steps = [
    { id: 1, label: "เริ่มต้น" },
    { id: 2, label: "เรื่องของเรา" },
    { id: 3, label: "มินิควิซ" },
    { id: 4, label: "คำถามสำคัญ" },
    { id: 5, label: "คำตอบของเธอ" },
  ];

  const visibleSteps = steps.filter((s) => s.id <= step);

  return (
    <div className="relative">
      <h1 className="text-3xl sm:text-4xl font-semibold text-center text-pink-600 tracking-wide drop-shadow-md font-kanit">
        For someone special 💖
      </h1>
      <p className="text-center text-sm text-slate-500 mt-1 font-kanit">
        เว็บไซต์นี้สร้างขึ้นมาเพื่อเธอคนเดียวจริง ๆ นะ
      </p>

      <div className="relative mt-6 flex items-center justify-between">
        <div className="absolute top-1/2 left-0 w-full h-[3px] -translate-y-1/2 bg-gradient-to-r from-pink-100 via-pink-200 to-pink-100 rounded-full"></div>

        {visibleSteps.map((s) => {
          const active = s.id === step;
          const passed = s.id < step;

          return (
            <div key={s.id} className="relative z-10 flex flex-col items-center flex-1">
              {active && (
                <div className="absolute -top-3 text-pink-400 text-lg animate-bounce">
                  💗
                </div>
              )}

              <div
                className={
                  "w-11 h-11 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 shadow-md border-2 " +
                  (active
                    ? "bg-pink-400 text-white scale-110 border-pink-300 shadow-pink-300"
                    : passed
                    ? "bg-pink-100 text-pink-500 border-pink-200"
                    : "bg-slate-100 text-slate-400 border-slate-200")
                }
              >
                {s.id}
              </div>

              <p className="mt-2 text-[11px] text-slate-600 font-medium tracking-wide font-kanit">
                {s.label}
              </p>

              {passed && (
                <div className="text-pink-300 text-[10px] mt-1 animate-pulse">
                  ❤
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Header;
