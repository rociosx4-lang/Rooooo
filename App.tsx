
import React, { useState } from 'react';
import { AppView } from './types';
import { FlashcardDeck } from './components/FlashcardDeck';
import { GrammarVisualizer } from './components/GrammarVisualizer';
import { ExerciseSection } from './components/ExerciseSection';
import { BookOpen, Layers, PenTool, Menu, BookType } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.VOCABULARY);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case AppView.VOCABULARY:
        return <FlashcardDeck />;
      case AppView.GRAMMAR:
        return <GrammarVisualizer />;
      case AppView.EXERCISES:
        // Key ensures component remounts and resets state when switching views
        return <ExerciseSection key="mixed" mode="mixed" />;
      case AppView.VOCAB_PRACTICE:
        // Key ensures component remounts and resets state when switching views
        return <ExerciseSection key="vocab" mode="vocabulary" />;
      default:
        return <FlashcardDeck />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
        currentView === view 
          ? 'bg-red-600 text-white shadow-md' 
          : 'text-stone-600 hover:bg-red-50 hover:text-red-700'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-red-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl font-sc shadow-sm">
               20
             </div>
             <div>
               <h1 className="text-xl font-bold text-stone-800 leading-none hidden sm:block">Developing Chinese</h1>
               <p className="text-xs text-stone-500 font-sc">快餐可以送到家里</p>
             </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavItem view={AppView.VOCABULARY} icon={BookOpen} label="Vocabulario" />
            <NavItem view={AppView.GRAMMAR} icon={Layers} label="Gramática" />
            <NavItem view={AppView.VOCAB_PRACTICE} icon={BookType} label="Práctica de Palabras" />
            <NavItem view={AppView.EXERCISES} icon={PenTool} label="Examen Mixto" />
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 p-4 flex flex-col gap-2 shadow-lg absolute w-full z-50">
             <NavItem view={AppView.VOCABULARY} icon={BookOpen} label="Vocabulario" />
             <NavItem view={AppView.GRAMMAR} icon={Layers} label="Gramática" />
             <NavItem view={AppView.VOCAB_PRACTICE} icon={BookType} label="Práctica de Palabras" />
             <NavItem view={AppView.EXERCISES} icon={PenTool} label="Examen Mixto" />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-stone-100 border-t border-stone-200 py-6 text-center">
        <p className="text-stone-500 text-sm">Lección 20 - 初级综合 I</p>
        <p className="text-stone-400 text-xs mt-1">Generado con React + Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
