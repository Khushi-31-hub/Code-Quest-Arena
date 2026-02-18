
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { INITIAL_QUESTIONS, LANGUAGES } from './constants';
import { Question, Language, QuizState } from './types';
import { generateDynamicQuestion } from './services/geminiService';
import { audioService } from './services/audioService';
import QuizCard from './components/QuizCard';
import Scoreboard from './components/Scoreboard';
import CodeEditor from './components/CodeEditor';
import { Terminal, Trophy, ChevronRight, RotateCcw, Zap, LayoutGrid, BrainCircuit, Globe, Volume2, VolumeX, Code2 } from 'lucide-react';

const App: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [viewMode, setViewMode] = useState<'quiz' | 'sandbox'>('quiz');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('soundEnabled');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    history: [],
    isFinished: false,
    timeLeft: 30
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    audioService.setEnabled(soundEnabled);
    localStorage.setItem('soundEnabled', JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  const startQuiz = (lang: Language) => {
    const langQuestions = INITIAL_QUESTIONS.filter(q => q.language === lang);
    setQuizQuestions(langQuestions);
    setSelectedLanguage(lang);
    setViewMode('quiz');
    setState({
      currentQuestionIndex: 0,
      score: 0,
      history: [],
      isFinished: false,
      timeLeft: 30
    });
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsShaking(false);
  };

  const startSandbox = (lang: Language) => {
    setSelectedLanguage(lang);
    setViewMode('sandbox');
  };

  const handleFinish = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState(prev => ({ ...prev, isFinished: true }));
  }, []);

  const handleNext = useCallback(async () => {
    if (state.currentQuestionIndex + 1 < quizQuestions.length) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        timeLeft: 30
      }));
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsShaking(false);
    } else {
      setIsGenerating(true);
      try {
        const newQuestion = await generateDynamicQuestion(selectedLanguage!);
        setQuizQuestions(prev => [...prev, newQuestion]);
        setState(prev => ({
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
          timeLeft: 30
        }));
        setSelectedAnswer(null);
        setIsAnswered(false);
        setIsShaking(false);
      } catch (error) {
        handleFinish();
      } finally {
        setIsGenerating(false);
      }
    }
  }, [state.currentQuestionIndex, quizQuestions.length, selectedLanguage, handleFinish]);

  const finalizeAnswer = (index: number, isCorrect: boolean) => {
    const currentQ = quizQuestions[state.currentQuestionIndex];
    
    setIsAnswered(true);
    if (isCorrect) {
      audioService.playCorrect();
    }

    setState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      history: [...prev.history, { 
        questionId: currentQ.id, 
        selectedAnswer: index, 
        isCorrect 
      }]
    }));
  };

  const handleAnswer = (index: number) => {
    if (isAnswered || isShaking) return;
    
    const currentQ = quizQuestions[state.currentQuestionIndex];
    const isCorrect = index === currentQ.correctAnswer;
    
    setSelectedAnswer(index);

    if (timerRef.current) clearInterval(timerRef.current);

    if (!isCorrect && index !== -1) {
      setIsShaking(true);
      audioService.playIncorrect();
      setTimeout(() => {
        setIsShaking(false);
        finalizeAnswer(index, isCorrect);
      }, 500);
    } else {
      finalizeAnswer(index, isCorrect);
    }
  };

  useEffect(() => {
    if (selectedLanguage && viewMode === 'quiz' && !state.isFinished && !isAnswered && !isGenerating && !isShaking) {
      timerRef.current = window.setInterval(() => {
        setState(prev => {
          if (prev.timeLeft <= 11 && prev.timeLeft > 1) {
            audioService.playTick();
          }
          if (prev.timeLeft <= 1) {
            handleAnswer(-1); // Timeout
            return { ...prev, timeLeft: 0 };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [selectedLanguage, viewMode, state.isFinished, isAnswered, isGenerating, isShaking]);

  const toggleSound = () => setSoundEnabled(!soundEnabled);

  if (!selectedLanguage) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        <button 
          onClick={toggleSound}
          className="absolute top-6 right-6 p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95"
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        <div className="text-center space-y-4 max-w-2xl animate-slide-up">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <Terminal className="w-12 h-12 text-blue-500" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            CodeQuest <span className="text-blue-500">Arena</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium">
            Challenge your engineering skills with AI-powered programming puzzles and coding sandboxes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {LANGUAGES.map((lang, idx) => (
            <div 
              key={lang.name}
              className="group relative flex flex-col p-1 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] overflow-hidden animate-slide-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="p-8 flex flex-col items-center">
                <div className={`text-3xl font-bold mb-4 px-6 py-4 rounded-2xl ${lang.color} transition-transform group-hover:scale-110`}>
                  {lang.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-6">{lang.name}</h3>
                
                <div className="flex flex-col w-full gap-2">
                  <button
                    onClick={() => startQuiz(lang.name as Language)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all text-sm hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Start Arena <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => startSandbox(lang.name as Language)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl transition-all text-sm border border-slate-700 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Sandbox <Code2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-12 text-slate-500 text-sm flex items-center gap-4 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center gap-1.5"><Zap className="w-4 h-4" /> AI Powered</div>
          <div className="w-1 h-1 bg-slate-800 rounded-full" />
          <div className="flex items-center gap-1.5"><BrainCircuit className="w-4 h-4" /> Dynamic Q's</div>
          <div className="w-1 h-1 bg-slate-800 rounded-full" />
          <div className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> Multi-Language</div>
        </footer>
      </div>
    );
  }

  if (viewMode === 'sandbox') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
        <CodeEditor 
          language={selectedLanguage}
          onCancel={() => setSelectedLanguage(null)}
          onSubmitSuccess={(data) => {
            audioService.playCorrect();
            setSelectedLanguage(null);
          }}
        />
      </div>
    );
  }

  if (state.isFinished) {
    const percentage = Math.round((state.score / quizQuestions.length) * 100);
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-950">
        <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center space-y-8 animate-slide-up shadow-2xl">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-yellow-500/20 rounded-full blur-2xl animate-pulse"></div>
            <Trophy className="w-24 h-24 text-yellow-500 mx-auto relative z-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-white">Arena Cleared!</h2>
            <p className="text-slate-400 font-medium">You dominated the <span className="text-blue-400">{selectedLanguage}</span> arena.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-6">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Score</p>
              <p className="text-3xl font-black text-white">{state.score} / {quizQuestions.length}</p>
            </div>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Success Rate</p>
              <p className="text-3xl font-black text-blue-500">{percentage}%</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setSelectedLanguage(null)}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <LayoutGrid className="w-5 h-5" /> Select Language
            </button>
            <button
              onClick={() => startQuiz(selectedLanguage)}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <RotateCcw className="w-5 h-5" /> Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = quizQuestions[state.currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center p-4 md:p-12">
      <button 
        onClick={toggleSound}
        className="absolute top-6 right-6 p-3 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all z-50 hover:scale-105 active:scale-95"
      >
        {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>

      {/* Progress bar and Scoreboard */}
      <div className="w-full max-w-3xl mb-4 space-y-6">
        <Scoreboard 
          score={state.score} 
          totalAnswered={state.history.length} 
          totalQuestions={quizQuestions.length} 
        />
        
        <div className="space-y-3">
          <div className="flex justify-between items-end text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100 uppercase tracking-tighter">Level {state.currentQuestionIndex + 1}</span>
              <span className="text-slate-500 text-xs font-bold">/ {quizQuestions.length}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter mr-1">Language:</span>
              <span className="font-bold text-blue-400">{selectedLanguage}</span>
            </div>
          </div>
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50 p-[2px]">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)" 
              style={{ width: `${((state.currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center mb-12">
        {currentQuestion && (
          <QuizCard
            key={currentQuestion.id} // Ensure fresh animation on each question change
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onSelect={handleAnswer}
            timeLeft={state.timeLeft}
            isAnswered={isAnswered}
            isShaking={isShaking}
          />
        )}
      </div>

      {isAnswered && (
        <div className="fixed bottom-12 w-full max-w-3xl px-4 animate-slide-up z-40">
          <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 p-5 rounded-3xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${selectedAnswer === currentQuestion.correctAnswer ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                {selectedAnswer === currentQuestion.correctAnswer ? <Trophy className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
              </div>
              <div>
                <p className="text-white font-bold leading-none mb-1">{selectedAnswer === currentQuestion.correctAnswer ? 'Brilliant!' : 'Incorrect'}</p>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Proceed to next level</p>
              </div>
            </div>
            <div className="flex gap-2">
               <button
                disabled={isGenerating}
                onClick={handleFinish}
                className="px-6 py-3 text-slate-500 hover:text-white font-bold transition-all rounded-xl disabled:opacity-50 text-sm"
              >
                Quit
              </button>
              <button
                disabled={isGenerating}
                onClick={handleNext}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98]"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Expanding Arena...
                  </>
                ) : (
                  <>
                    Next Level <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
