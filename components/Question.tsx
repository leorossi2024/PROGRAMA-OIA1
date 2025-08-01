
import React from 'react';
import { QuestionType, OptionKey } from '../types';
import StarIcon from './icons/StarIcon';

interface QuestionProps {
  questionData: QuestionType;
  questionNumber: number;
  totalQuestions: number;
  onAnswerSelect: (selectedOption: OptionKey) => void;
  selectedAnswer: OptionKey | null;
  feedback: string | null;
  isCorrect: boolean | null;
  onNext: () => void;
}

const getButtonClass = (
  optionKey: OptionKey,
  selectedAnswer: OptionKey | null,
  correctAnswer: OptionKey,
  isCorrect: boolean | null
) => {
  const baseClasses = 'w-full text-white font-bold p-4 flex items-center justify-start text-left transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-105';
  
  const shapeClasses = {
    A: 'rounded-lg bg-red-500 hover:bg-red-600',
    B: 'rounded-lg bg-blue-500 hover:bg-blue-600',
    C: 'rounded-lg bg-green-500 hover:bg-green-600',
    D: 'rounded-lg bg-yellow-500 hover:bg-yellow-600',
  };

  if (selectedAnswer === null) {
    return `${baseClasses} ${shapeClasses[optionKey]}`;
  }

  // An answer has been selected
  const isSelected = selectedAnswer === optionKey;
  const isCorrectAnswer = optionKey === correctAnswer;

  if (isCorrectAnswer) {
    return `${baseClasses} ${shapeClasses[optionKey]} ring-4 ring-offset-2 ring-offset-slate-800 ring-green-400 scale-105`;
  }
  if (isSelected && !isCorrect) {
    return `${baseClasses} ${shapeClasses[optionKey]} ring-4 ring-offset-2 ring-offset-slate-800 ring-red-400`;
  }

  return `${baseClasses} ${shapeClasses[optionKey]}`;
};


const OptionShape = ({ optionKey }: { optionKey: OptionKey }) => {
  const baseClass = "w-12 h-12 mr-4 flex-shrink-0 flex items-center justify-center text-2xl font-extrabold text-white";
  switch (optionKey) {
    case 'A':
      return <div className={`${baseClass} bg-red-700 rounded-full`}>A</div>;
    case 'B':
      return <div className={`${baseClass} bg-blue-700 rounded-md`}>B</div>;
    case 'C':
      return <div className={`${baseClass} bg-green-700 rounded-full w-20`}>C</div>;
    case 'D':
      return <div className={`${baseClass} bg-yellow-700 p-2`} style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}>D</div>;
  }
};


const Question: React.FC<QuestionProps> = ({
  questionData,
  questionNumber,
  totalQuestions,
  onAnswerSelect,
  selectedAnswer,
  feedback,
  isCorrect,
  onNext
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-slate-800 rounded-2xl shadow-2xl transition-all duration-500">
      <div className="mb-6">
        <p className="text-lg font-semibold text-cyan-400">Pergunta {questionNumber} de {totalQuestions}</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">{questionData.question}</h2>
      </div>

      <div className="space-y-4">
        {(Object.keys(questionData.options) as OptionKey[]).map((key) => (
          <button
            key={key}
            onClick={() => onAnswerSelect(key)}
            disabled={selectedAnswer !== null}
            className={getButtonClass(key, selectedAnswer, questionData.correctAnswer, isCorrect)}
          >
            <OptionShape optionKey={key} />
            <span className="flex-1">{questionData.options[key].text}</span>
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <div className="mt-6 p-5 rounded-lg animate-fade-in bg-slate-700">
          <h3 className="text-2xl font-bold mb-2">
            {isCorrect ? '✅ Parabéns! Você acertou! 🎉' : '❌ Quase lá! Vamos entender melhor. 🤔'}
          </h3>
          <p className="text-lg text-slate-200">{feedback}</p>
          <button
            onClick={onNext}
            className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg text-xl transition-transform transform hover:scale-105"
          >
            Próxima Pergunta
          </button>
        </div>
      )}
    </div>
  );
};

export default Question;
