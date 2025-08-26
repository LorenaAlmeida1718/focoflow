import React from 'react';
import { Timer, BarChart3, Music, Target } from 'lucide-react';

interface HeaderProps {
  activeView: 'timer' | 'stats';
  setActiveView: (view: 'timer' | 'stats') => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                FocusFlow
              </h1>
              <p className="text-sm text-gray-600">Foco e Produtividade</p>
            </div>
          </div>
          
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => setActiveView('timer')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeView === 'timer'
                  ? 'bg-purple-100 text-purple-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span className="hidden sm:inline">Cronômetro</span>
            </button>
            <button
              onClick={() => setActiveView('stats')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeView === 'stats'
                  ? 'bg-purple-100 text-purple-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Estatísticas</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;