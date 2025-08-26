import React, { useState } from 'react';
import { Target, Plus, Trash2 } from 'lucide-react';
import { useGoal } from '../contexts/GoalContext';

const GoalPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'short' | 'medium' | 'long'>('short');
  const [newGoal, setNewGoal] = useState({ title: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const { goals, addGoal, deleteGoal, getGoalsByType } = useGoal();

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.title.trim()) {
      addGoal(newGoal.title.trim(), newGoal.description.trim(), activeTab);
      setNewGoal({ title: '', description: '' });
      setShowForm(false);
    }
  };

  const tabs = [
    { id: 'short' as const, label: 'Curto Prazo', color: 'text-green-600' },
    { id: 'medium' as const, label: 'Médio Prazo', color: 'text-yellow-600' },
    { id: 'long' as const, label: 'Longo Prazo', color: 'text-red-600' },
  ];

  const currentGoals = getGoalsByType(activeTab);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-blue-500" />
          <h2 className="text-lg font-semibold text-gray-900">Minhas Metas</h2>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <form onSubmit={handleAddGoal} className="mb-6 space-y-3 p-4 bg-gray-50 rounded-lg">
          <input
            type="text"
            value={newGoal.title}
            onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Título da meta"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            required
          />
          <textarea
            value={newGoal.description}
            onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Descrição (opcional)"
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Adicionar
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setNewGoal({ title: '', description: '' });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* Goals List */}
      <div className="space-y-3">
        {currentGoals.length === 0 ? (
          <p className="text-gray-500 text-sm italic py-4 text-center">
            Nenhuma meta de {activeTab === 'short' ? 'curto' : activeTab === 'medium' ? 'médio' : 'longo'} prazo
          </p>
        ) : (
          currentGoals.map((goal) => (
            <div
              key={goal.id}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm mb-1">
                    {goal.title}
                  </h4>
                  {goal.description && (
                    <p className="text-gray-600 text-xs mb-2">
                      {goal.description}
                    </p>
                  )}
                  <p className="text-xs text-gray-500">
                    Criada em {goal.createdAt.toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors ml-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GoalPanel;