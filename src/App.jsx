import Header from "./components/Header";
import Landing from "./components/Landing";
import Story from "./components/Story";
import Quiz from "./components/Quiz";
import Ask from "./components/Ask";
import Result from "./components/Result";
import React, { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState(null);

  const handleStart = () => setStep(2);
  const handleNextFromStory = () => setStep(3);
  const handleNextFromQuiz = () => setStep(4);

  const handleChooseYes = () => {
    setAnswer("yes");
    setStep(5);
  };

  const handleChooseThink = () => {
    setAnswer("think");
    setStep(5);
  };

  let content = null;

  if (step === 1) {
    content = <Landing onStart={handleStart} />;
  } else if (step === 2) {
    content = <Story onNext={handleNextFromStory} />;
  } else if (step === 3) {
    content = <Quiz onNext={handleNextFromQuiz} />;
  } else if (step === 4) {
    content = <Ask onYes={handleChooseYes} onThink={handleChooseThink} />;
  } else if (step === 5) {
    content = <Result answer={answer} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-100 to-white text-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_18px_60px_rgba(244,114,182,0.35)] border border-pink-200 p-6 sm:p-8">
        <Header step={step} />
        <div className="mt-6 fade-slide">
          {content}
        </div>
      </div>
    </div>
  );
}

export default App;
