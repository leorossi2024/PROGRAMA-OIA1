import React from 'react';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, totalQuestions, onRestart }) => {
  let medal: { icon: string; name: string; color: string; message: string; };

  if (score <= 10) {
    medal = { icon: '🥉', name: 'Bronze', color: 'text-amber-600', message: 'Você deu os primeiros passos no mundo da programação! Continue explorando para criar projetos incríveis!' };
  } else if (score <= 15) {
    medal = { icon: '🥈', name: 'Prata', color: 'text-slate-400', message: 'Ótimo trabalho! Você já entende bem a lógica de programação e como resolver problemas.' };
  } else {
    medal = { icon: '🥇', name: 'Ouro', color: 'text-yellow-400', message: 'Incrível! Você é um verdadeiro mestre da programação e da resolução de problemas com Scratch e IA! Parabéns!' };
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-slate-800 rounded-2xl shadow-2xl text-center flex flex-col items-center animate-fade-in">
      <h2 className="text-4xl font-extrabold text-white mb-4">Quiz Finalizado!</h2>
      <p className="text-xl text-slate-300 mb-6">Sua pontuação final foi:</p>
      
      <div className="text-8xl font-bold text-cyan-400 mb-6">
        {score} / {totalQuestions}
      </div>

      <div className="flex flex-col items-center mb-8 p-6 bg-slate-700 rounded-xl">
        <span className="text-8xl mb-4">{medal.icon}</span>
        <h3 className={`text-5xl font-bold ${medal.color}`}>{medal.name}</h3>
        <p className="text-lg text-slate-200 mt-4 max-w-md">{medal.message}</p>
      </div>

      <button
        onClick={onRestart}
        className="w-full max-w-sm bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-6 rounded-lg text-2xl transition-transform transform hover:scale-105"
      >
        Jogar Novamente
      </button>
    </div>
  );
};

export default Results;
