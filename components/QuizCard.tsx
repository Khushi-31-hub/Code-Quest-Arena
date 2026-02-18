
import React from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, Info, Timer, CircleDot } from 'lucide-react';

interface QuizCardProps {
  question: Question;
  selectedAnswer: number | null;
  onSelect: (index: number) => void;
  timeLeft: number;
  isAnswered: boolean;
  isShaking?: boolean;
}

const QuizCard: React.FC<QuizCardProps> = ({ 
  question, 
  selectedAnswer, 
  onSelect, 
  timeLeft,
  isAnswered,
  isShaking = false
}) => {
  const isUrgent = timeLeft < 10;

  return (
    <div className={`w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 animate-slide-up ${!isAnswered && !isShaking ? 'animate-pulse-glow' : ''}`}>
      {/* Header */}
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
            question.difficulty === 'easy' ? 'bg-green-500/10 text-green-400' :
            question.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
            'bg-red-500/10 text-red-400'
          }`}>
            {question.difficulty}
          </span>
          <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">{question.language}</span>
        </div>
        
        <div className={`flex items-center gap-2 font-mono text-xl font-bold transition-colors duration-300 ${isUrgent ? 'animate-countdown-urgent' : 'text-slate-300'}`}>
          <Timer className="w-5 h-5" />
          {timeLeft}s
        </div>
      </div>

      <div className="p-8 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 leading-tight">
          {question.question}
        </h2>

        {question.codeSnippet && (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <pre className="relative bg-slate-950 p-5 rounded-lg border border-slate-800 text-blue-300 font-mono text-sm overflow-x-auto selection:bg-blue-500/20">
              <code>{question.codeSnippet}</code>
            </pre>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {question.options.map((option, idx) => {
            const isCorrect = idx === question.correctAnswer;
            const isSelected = idx === selectedAnswer;
            
            let variantClasses = "bg-slate-800/40 border-slate-700/50 hover:border-blue-500/40 hover:bg-slate-800/80 text-slate-300";
            let animationClasses = "hover:scale-[1.015] active:scale-[0.99]";

            if (isAnswered) {
              animationClasses = "";
              if (isCorrect) variantClasses = "bg-green-500/20 border-green-500 text-green-100 shadow-[0_0_20px_rgba(34,197,94,0.1)]";
              else if (isSelected) variantClasses = "bg-red-500/20 border-red-500 text-red-100 shadow-[0_0_20px_rgba(239,68,68,0.1)]";
              else variantClasses = "bg-slate-800/20 border-slate-800/50 opacity-40 text-slate-500";
            } else if (isSelected) {
              variantClasses = "bg-blue-500/20 border-blue-500 text-blue-100 shadow-[0_0_25px_rgba(59,130,246,0.3)] ring-1 ring-blue-500/50";
              if (isShaking) animationClasses = "animate-shake";
              else animationClasses = "scale-[1.02]";
            }

            return (
              <button
                key={idx}
                disabled={isAnswered || isShaking}
                onClick={() => onSelect(idx)}
                className={`flex items-center justify-between p-5 rounded-xl border-2 transition-all duration-300 text-left group relative overflow-hidden ${variantClasses} ${animationClasses}`}
              >
                <span className="flex-1 font-semibold z-10">{option}</span>
                <span className="ml-3 z-10 flex-shrink-0">
                  {isAnswered ? (
                    <>
                      {isCorrect && <CheckCircle2 className="w-6 h-6 text-green-500 animate-slide-up" />}
                      {isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-500 animate-slide-up" />}
                    </>
                  ) : (
                    isSelected && <CircleDot className="w-5 h-5 text-blue-400 animate-pulse" />
                  )}
                </span>
                {isSelected && !isAnswered && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-8 p-6 bg-slate-950/50 border border-slate-800/50 rounded-xl animate-slide-up relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Info className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-blue-100 text-xs mb-1 uppercase tracking-widest">Logic Breakdown</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
