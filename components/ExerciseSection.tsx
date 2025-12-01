import React, { useState, useEffect, useRef } from 'react';
import { generateExercises } from '../services/geminiService';
import { QuizQuestion, Vocabulary, GrammarPoint } from '../types';
import { VOCABULARY_LIST, GRAMMAR_POINTS } from '../constants';
import { RefreshCw, Check, X, Loader2, Trophy, BrainCircuit, BookType, LayoutGrid } from 'lucide-react';

interface ExerciseSectionProps {
  mode?: 'mixed' | 'vocabulary';
}

export const ExerciseSection: React.FC<ExerciseSectionProps> = ({ mode = 'mixed' }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Pools
  const [vocabPool, setVocabPool] = useState<Vocabulary[]>([]);
  const [currentVocabBatch, setCurrentVocabBatch] = useState<Vocabulary[]>([]);
  const initialized = useRef(false);

  // Shuffle helper
  const shuffle = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const getNextBatchOfVocabulary = (count: number): Vocabulary[] => {
    let currentPool = [...vocabPool];
    
    if (currentPool.length < count) {
      // Refill pool if running low
      const fullShuffled = shuffle(VOCABULARY_LIST);
      const leftoversIds = new Set(currentPool.map(v => v.id));
      const newItems = fullShuffled.filter(v => !leftoversIds.has(v.id));
      
      const needed = count - currentPool.length;
      const fillItems = newItems.slice(0, needed);
      
      const batch = [...currentPool, ...fillItems];
      const nextPool = newItems.slice(needed);
      
      setVocabPool(nextPool);
      return batch;
    } else {
      const batch = currentPool.slice(0, count);
      setVocabPool(currentPool.slice(count));
      return batch;
    }
  };

  const getRandomGrammarPoints = (count: number): GrammarPoint[] => {
    if (count === 0) return [];
    
    // Since there are few grammar points, we just pick 'count' random ones.
    const shuffled = shuffle(GRAMMAR_POINTS);
    if (count <= shuffled.length) {
      return shuffled.slice(0, count);
    }
    
    // If we need more than we have, repeat
    const result: GrammarPoint[] = [];
    while (result.length < count) {
      const remaining = count - result.length;
      const chunk = shuffled.slice(0, Math.min(remaining, shuffled.length));
      result.push(...chunk);
    }
    return result;
  };

  const fetchQuestions = async () => {
    setLoading(true);
    setSubmitted(false);
    setUserAnswers({});
    setScore(0);
    
    try {
      const isVocabMode = mode === 'vocabulary';
      // If vocab mode: 10 vocab, 0 grammar
      // If mixed mode: 5 vocab, 5 grammar
      const targetVocabCount = isVocabMode ? 10 : 5;
      const targetGrammarCount = isVocabMode ? 0 : 5;

      const targetVocab = getNextBatchOfVocabulary(targetVocabCount);
      const targetGrammar = getRandomGrammarPoints(targetGrammarCount);
      
      setCurrentVocabBatch(targetVocab); // Save batch for UI in vocab mode

      const newQuestions = await generateExercises(targetVocab, targetGrammar);
      
      // Shuffle the final questions so vocab and grammar are mixed in presentation
      // For vocab mode, shuffling questions is good too, even if we show the word bank
      setQuestions(shuffle(newQuestions));
    } catch (error) {
      console.error("Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  // Initial load logic
  useEffect(() => {
    // Reset pool when mode changes to ensure fresh start
    setVocabPool(shuffle(VOCABULARY_LIST));
    initialized.current = true;
    
    const timer = setTimeout(() => {
      fetchQuestions();
    }, 0);
    
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]); 

  const handleSelectAnswer = (questionId: string, answer: string) => {
    if (submitted) return;
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setSubmitted(true);
  };

  const getScoreColor = () => {
    const ratio = score / questions.length;
    if (ratio >= 0.9) return 'text-green-600';
    if (ratio >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Helper to check if a word from the bank has been used
  const isWordUsed = (word: string) => Object.values(userAnswers).includes(word);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px]">
        <Loader2 className="w-16 h-16 text-red-600 animate-spin mb-4" />
        <h3 className="text-xl text-stone-800 font-bold mb-2">
          {mode === 'vocabulary' ? 'Generando Relleno de Palabras...' : 'Generando Ejercicios Mixtos...'}
        </h3>
        <p className="text-stone-500 max-w-md text-center">
          {mode === 'vocabulary' 
            ? 'La IA está creando oraciones únicas para 10 palabras del vocabulario.'
            : 'La IA está preparando 5 preguntas de vocabulario y 5 de gramática.'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
           <h2 className="text-3xl font-bold text-red-800 font-sc flex items-center gap-2">
             {mode === 'vocabulary' ? <BookType className="w-8 h-8" /> : <BrainCircuit className="w-8 h-8" />}
             {mode === 'vocabulary' ? '生词填空 (Relleno de Palabras)' : '综合练习 (Práctica Mixta)'}
           </h2>
           <p className="text-stone-500 text-sm mt-1">
             {mode === 'vocabulary' 
               ? 'Usa las 10 palabras del banco para completar las oraciones.' 
               : '10 preguntas aleatorias: Vocabulario y Gramática.'}
           </p>
        </div>
        <button 
          onClick={fetchQuestions}
          className="flex items-center gap-2 px-6 py-3 text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors shadow-md font-bold"
        >
          <RefreshCw size={18} />
          {mode === 'vocabulary' ? 'Nuevas Palabras' : 'Nuevas Preguntas'}
        </button>
      </div>

      {submitted && (
        <div className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-stone-200 text-center animate-bounce-in">
           <Trophy className={`w-12 h-12 mx-auto mb-2 ${getScoreColor()}`} />
           <h3 className="text-2xl font-bold text-stone-800">Tu Puntuación</h3>
           <p className={`text-4xl font-black my-2 ${getScoreColor()}`}>{score} / {questions.length}</p>
           <p className="text-stone-500">{score >= (questions.length * 0.8) ? '¡Excelente trabajo!' : 'Sigue practicando.'}</p>
        </div>
      )}

      {/* Word Bank for Vocabulary Mode */}
      {mode === 'vocabulary' && (
        <div className="bg-red-50 p-6 rounded-xl border-2 border-red-100 mb-8 shadow-sm">
           <div className="flex items-center gap-2 mb-4 text-red-800 font-bold uppercase tracking-wider text-sm">
             <LayoutGrid size={18} />
             Banco de Palabras (Word Bank)
           </div>
           <div className="flex flex-wrap gap-2 justify-center">
             {currentVocabBatch.map((vocab) => {
               const used = isWordUsed(vocab.hanzi);
               return (
                 <div 
                   key={vocab.id}
                   className={`px-4 py-2 rounded-lg font-sc font-bold text-lg border transition-all ${
                     used 
                       ? 'bg-stone-200 text-stone-400 border-stone-200 line-through' 
                       : 'bg-white text-stone-800 border-stone-300 shadow-sm'
                   }`}
                 >
                   {vocab.hanzi}
                 </div>
               );
             })}
           </div>
        </div>
      )}

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const isCorrect = userAnswers[q.id] === q.correctAnswer;
          const isGrammar = q.type === 'grammar';
          
          // For vocabulary mode, the options are the entire batch.
          // For mixed mode, the options are generated by the AI (4 options).
          const displayOptions = mode === 'vocabulary' 
            ? currentVocabBatch.map(v => v.hanzi) // Use the 10 words
            : q.options;

          return (
            <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-4">
                <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${isGrammar ? 'bg-purple-100 text-purple-700' : 'bg-red-50 text-red-600'}`}>
                  {isGrammar ? 'Gramática' : 'Vocabulario'}
                </span>
                <span className="text-stone-400 font-mono text-sm">#{idx + 1}</span>
              </div>
              
              <h3 className="text-xl font-medium text-stone-800 mb-6 font-sc leading-relaxed">
                {q.question}
              </h3>

              <div className={`grid gap-3 ${mode === 'vocabulary' ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {displayOptions.map((opt) => {
                  let buttonStyle = "border-stone-200 hover:bg-stone-50 text-stone-700";
                  
                  if (submitted) {
                    if (opt === q.correctAnswer) {
                      buttonStyle = "bg-green-100 border-green-500 text-green-800";
                    } else if (userAnswers[q.id] === opt) {
                      buttonStyle = "bg-red-100 border-red-500 text-red-800";
                    } else {
                      buttonStyle = "opacity-50 border-stone-100";
                    }
                  } else if (userAnswers[q.id] === opt) {
                    buttonStyle = "bg-blue-50 border-blue-500 text-blue-800 ring-1 ring-blue-500";
                  }

                  // In Vocab mode, simplified styling for the many options
                  const isCompact = mode === 'vocabulary';

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectAnswer(q.id, opt)}
                      disabled={submitted}
                      className={`relative rounded-lg border-2 text-left transition-all font-sc flex items-center justify-between ${
                        isCompact ? 'p-2 text-sm justify-center' : 'p-4 text-lg'
                      } ${buttonStyle}`}
                    >
                      <span>{opt}</span>
                      {/* Check/X icons only shown on larger buttons or if room permits, otherwise color indicates state */}
                      {!isCompact && submitted && opt === q.correctAnswer && <Check size={20} className="text-green-600 flex-shrink-0 ml-2" />}
                      {!isCompact && submitted && userAnswers[q.id] === opt && opt !== q.correctAnswer && <X size={20} className="text-red-600 flex-shrink-0 ml-2" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 p-4 bg-stone-50 rounded-lg border-l-4 border-blue-400 text-sm animate-fade-in">
                  <span className="font-bold text-blue-800 block mb-1">Explicación:</span>
                  <p className="text-stone-700">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && questions.length > 0 && (
        <div className="sticky bottom-6 mt-8 flex justify-center">
           <button
             onClick={handleSubmit}
             disabled={Object.keys(userAnswers).length < questions.length}
             className="bg-red-600 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 flex items-center gap-2"
           >
             <Check size={20} />
             Verificar Respuestas ({Object.keys(userAnswers).length}/{questions.length})
           </button>
        </div>
      )}
    </div>
  );
};