import React, { useState } from 'react';
import { LogOut, BarChart3, Target } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import TaskPanel from './TaskPanel';
import TimerSection from './TimerSection';
import GoalPanel from './GoalPanel';
import Dashboard from './Dashboard';

const MainApp: React.FC = () => {
  const [activeView, setActiveView] = useState<'main' | 'dashboard'>('main');
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">FocusFlow</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <nav className="flex space-x-2">
                <button
                  onClick={() => setActiveView('main')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeView === 'main'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  Cronômetro
                </button>
                <button
                  onClick={() => setActiveView('dashboard')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1 ${
                    activeView === 'dashboard'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
              </nav>
              
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">Olá, {user?.name}</span>
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Sair"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {activeView === 'main' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Task Panel - Left */}
            <div className="lg:col-span-1">
              <TaskPanel />
            </div>
            
            {/* Timer Section - Center */}
            <div className="lg:col-span-2">
              <TimerSection />
            </div>
            
            {/* Goal Panel - Right */}
            <div className="lg:col-span-1">
              <GoalPanel />
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Dashboard />
        </div>
      )}
    </div>
  );
};

export default MainApp;