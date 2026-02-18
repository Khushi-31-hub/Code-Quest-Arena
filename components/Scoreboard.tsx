
import React from 'react';
import { Target, Award, BarChart3 } from 'lucide-react';

interface ScoreboardProps {
  score: number;
  totalAnswered: number;
  totalQuestions: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, totalAnswered, totalQuestions }) => {
  const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;

  return (
    <div className="w-full max-w-3xl grid grid-cols-3 gap-4 mb-6 animate-slide-up">
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-4 group hover:border-blue-500/30 transition-colors">
        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Score</p>
          <p className="text-xl font-black text-white">{score}</p>
        </div>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-4 group hover:border-green-500/30 transition-colors">
        <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Accuracy</p>
          <p className="text-xl font-black text-white">{accuracy}%</p>
        </div>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-4 group hover:border-indigo-500/30 transition-colors">
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
          <BarChart3 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Progress</p>
          <p className="text-xl font-black text-white">
            {totalAnswered}<span className="text-slate-600 text-sm font-bold"> / {totalQuestions}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
