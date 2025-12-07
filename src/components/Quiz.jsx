function Quiz({ onNext }) {
  const choices = ["เฉยๆ แหละมั้ง", "ชอบนิดหน่อย", "ชอบมากกก💕"];

  const handleClickChoice = () => {
    onNext();
  };

  return (
    <div className="py-6 font-kanit">
      <h2 className="text-xl font-semibold text-center text-pink-500 mb-3">
        Mini Quiz
      </h2>

      <p className="text-sm text-center text-slate-600 mb-5">
        เดาว่า… พี่คิดว่าผมรู้สึกยังไงกับพี่?
      </p>

      <div className="space-y-3">
        {choices.map((c, idx) => (
          <button
            key={idx}
            onClick={handleClickChoice}
            className="w-full text-left px-5 py-4 rounded-2xl bg-pink-50 hover:bg-pink-100 
                       border border-pink-100 text-slate-700 text-sm 
                       shadow-sm hover:shadow-md transition-all duration-200 
                       hover:-translate-y-0.5 active:scale-95"
          >
            <span className="mr-2">🌸</span>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-100 
                      text-xs text-amber-700 text-center shadow-sm">
        ไม่ว่าจะตอบข้อไหน…  
        <br />
        ข้อความนี้จะไม่เปลี่ยนนะ 😊
      </div>
    </div>
  );
}

export default Quiz;
