import React, { useState } from 'react';
import { GRAMMAR_POINTS } from '../constants';
import { ArrowRight, Box, MapPin, CheckCircle } from 'lucide-react';

export const GrammarVisualizer: React.FC = () => {
  const [activeId, setActiveId] = useState(GRAMMAR_POINTS[0].id);
  const activePoint = GRAMMAR_POINTS.find(p => p.id === activeId) || GRAMMAR_POINTS[0];

  const renderVisual = (pointId: string) => {
    switch (pointId) {
      case 'g1': // V + 到
        return (
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 py-8 px-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-400 flex items-center justify-center text-2xl font-bold font-sc shadow-md z-10">
                送 (sòng)
              </div>
              <span className="mt-2 text-sm text-blue-800 font-bold">Verbo (Acción)</span>
            </div>
            
            <div className="flex flex-col items-center relative w-full md:w-32">
               <div className="h-1 bg-blue-300 w-full absolute top-1/2 -translate-y-1/2"></div>
               <div className="bg-blue-600 text-white px-3 py-1 rounded-full z-10 text-sm font-bold">到 (dào)</div>
               <ArrowRight className="text-blue-600 absolute right-0 top-1/2 -translate-y-1/2 translate-x-1" />
            </div>

            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-lg bg-green-100 border-4 border-green-500 flex items-center justify-center text-2xl font-bold font-sc shadow-md z-10">
                家 (jiā)
              </div>
              <span className="mt-2 text-sm text-green-800 font-bold">Destino / Resultado</span>
            </div>
          </div>
        );
      case 'g2': // V + 在
        return (
           <div className="flex flex-col md:flex-row items-center justify-center gap-4 py-8 px-4 bg-orange-50 rounded-xl border border-orange-100">
             <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-white border-4 border-orange-400 flex items-center justify-center text-xl font-bold font-sc shadow-md">
                坐 (zuò)
              </div>
              <span className="mt-2 text-sm text-orange-800 font-bold">Verbo</span>
            </div>
            
            <div className="flex items-center text-orange-600 font-bold text-2xl">+</div>

            <div className="flex flex-col items-center">
               <div className="w-16 h-16 rounded-full bg-orange-200 flex items-center justify-center text-xl font-bold font-sc shadow-inner">
                 在
               </div>
               <span className="mt-2 text-xs text-orange-800">Partícula</span>
            </div>

            <div className="flex items-center text-orange-600 font-bold text-2xl">+</div>

            <div className="flex flex-col items-center relative">
               <MapPin className="w-12 h-12 text-red-500 mb-1" />
               <div className="px-4 py-2 bg-white border-2 border-orange-300 rounded-lg font-sc font-bold">
                 椅子上
               </div>
               <span className="mt-2 text-sm text-orange-800 font-bold">Ubicación</span>
            </div>
           </div>
        );
      case 'g3': // 又...又...
        return (
          <div className="flex items-center justify-center gap-6 py-8 px-4 bg-purple-50 rounded-xl border border-purple-100">
             <div className="flex flex-col items-center animate-pulse">
                <div className="text-4xl font-bold text-purple-600 font-sc">又</div>
                <div className="mt-2 px-4 py-2 bg-white rounded-lg shadow text-lg font-sc">便宜</div>
             </div>
             <div className="text-3xl text-purple-300">+</div>
             <div className="flex flex-col items-center animate-pulse" style={{animationDelay: '0.5s'}}>
                <div className="text-4xl font-bold text-purple-600 font-sc">又</div>
                <div className="mt-2 px-4 py-2 bg-white rounded-lg shadow text-lg font-sc">好吃</div>
             </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-48 bg-gray-50 rounded-xl border border-gray-200">
             <p className="text-gray-400">Selecciona un punto gramatical para ver la explicación.</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-3xl font-bold text-red-800 mb-6 font-sc text-center">语法可视化 - Gramática Visual</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar List */}
        <div className="space-y-2">
          {GRAMMAR_POINTS.map((point) => (
            <button
              key={point.id}
              onClick={() => setActiveId(point.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                activeId === point.id 
                  ? 'bg-red-600 text-white shadow-md transform scale-105' 
                  : 'bg-white text-stone-600 hover:bg-red-50 border border-stone-200'
              }`}
            >
              <h3 className="font-bold text-sm">{point.title}</h3>
              <p className="text-xs opacity-80 mt-1 truncate">{point.structure}</p>
            </button>
          ))}
        </div>

        {/* Visualization Area */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100">
             <div className="mb-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-2">{activePoint.title}</h3>
                <p className="text-stone-600 leading-relaxed">{activePoint.explanation}</p>
             </div>

             {renderVisual(activeId)}

             <div className="mt-6 space-y-3">
               <h4 className="font-bold text-stone-700 flex items-center gap-2">
                 <CheckCircle size={18} className="text-green-500" />
                 Ejemplos:
               </h4>
               {activePoint.examples.map((ex, idx) => (
                 <div key={idx} className="bg-stone-50 p-3 rounded-lg border-l-4 border-red-400">
                   <p className="text-lg font-sc text-stone-800">{ex.hanzi}</p>
                   <p className="text-sm text-stone-500">{ex.pinyin}</p>
                   <p className="text-sm text-stone-600 italic mt-1">{ex.spanish}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};