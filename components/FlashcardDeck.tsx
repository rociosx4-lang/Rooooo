import React, { useState } from 'react';
import { Volume2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { VOCABULARY_LIST } from '../constants';

export const FlashcardDeck: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = VOCABULARY_LIST[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % VOCABULARY_LIST.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + VOCABULARY_LIST.length) % VOCABULARY_LIST.length);
    }, 200);
  };

  const playAudio = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] p-4 w-full max-w-2xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-red-800 mb-2 font-sc">生词卡片</h2>
        <p className="text-stone-500">Tarjeta {currentIndex + 1} de {VOCABULARY_LIST.length}</p>
      </div>

      <div 
        className="group perspective-1000 w-full h-80 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>
          {/* Front */}
          <div className="absolute w-full h-full bg-white rounded-2xl shadow-xl border-2 border-red-100 p-8 flex flex-col items-center justify-center backface-hidden">
            <span className="text-6xl font-bold text-stone-800 font-sc mb-4">{currentCard.hanzi}</span>
            <p className="text-stone-400 text-sm mt-4">(Toca para voltear)</p>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full bg-red-50 rounded-2xl shadow-xl border-2 border-red-200 p-8 flex flex-col items-center justify-center backface-hidden rotate-y-180">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-3xl font-bold text-red-700">{currentCard.pinyin}</h3>
              <button 
                onClick={(e) => playAudio(e, currentCard.hanzi)}
                className="p-2 rounded-full hover:bg-red-100 text-red-600 transition-colors"
              >
                <Volume2 size={24} />
              </button>
            </div>
            <p className="text-xl text-stone-800 font-semibold mb-6 text-center">{currentCard.spanish}</p>
            <div className="bg-white/60 p-4 rounded-lg w-full text-center">
              <p className="text-stone-600 font-sc text-lg mb-1">{currentCard.example}</p>
              <p className="text-stone-400 text-xs">Ejemplo</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button 
          onClick={handlePrev}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 text-stone-700 rounded-full shadow-sm hover:bg-stone-50 transition-colors font-semibold"
        >
          <ChevronLeft size={20} />
          Anterior
        </button>
        <button 
          onClick={handleNext}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition-colors font-semibold"
        >
          Siguiente
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};