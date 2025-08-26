import React, { useState } from 'react';
import { Plus, Check, Trash2, Calendar } from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import { useGoal } from '../contexts/GoalContext';

const TaskPanel: React.FC = () => {
  const [newTaskText, setNewTaskText] = useState('');
  const [selectedGoalId, setSelectedGoalId] = useState('');
  const { tasks, addTask, toggleTask, deleteTask, getTodayTasks } = useTask();
  const { goals } = useGoal();

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText.trim(), selectedGoalId || undefined);
      setNewTaskText('');
      setSelectedGoalId('');
    }
  };

  const todayTasks = getTodayTasks();
  const activeTasks = todayTasks.filter(task => !task.completed);
  const completedTasks = todayTasks.filter(task => task.completed);

  const getDayName = () => {
    const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    return days[new Date().getDay()];
  };

  const getGoalTitle = (goalId?: string) => {
    if (!goalId) return null;
    const goal = goals.find(g => g.id === goalId);
    return goal?.title;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit">
      {/* Header */}
      <div className="flex items-center space-x-2 mb-6">
        <Calendar className="w-5 h-5 text-blue-500" />
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Agenda</h2>
          <p className="text-sm text-gray-600">Hoje: {getDayName()}</p>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="mb-6 space-y-3">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Nova tarefa..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
        
        {goals.length > 0 && (
          <select
            value={selectedGoalId}
            onChange={(e) => setSelectedGoalId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="">Vincular a uma meta (opcional)</option>
            {goals.map(goal => (
              <option key={goal.id} value={goal.id}>
                {goal.title} ({goal.type === 'short' ? 'Curto' : goal.type === 'medium' ? 'Médio' : 'Longo'} Prazo)
              </option>
            ))}
          </select>
        )}
        
        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar</span>
        </button>
      </form>

      {/* Active Tasks */}
      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-medium text-gray-700">
          Tarefas Ativas ({activeTasks.length})
        </h3>
        
        {activeTasks.length === 0 ? (
          <p className="text-gray-500 text-sm italic py-4">Nenhuma tarefa para hoje</p>
        ) : (
          <div className="space-y-2">
            {activeTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0 w-5 h-5 border-2 border-gray-300 rounded-full hover:border-blue-500 transition-colors mt-0.5"
                />
                
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 text-sm">{task.text}</p>
                  {task.goalId && (
                    <p className="text-xs text-blue-600 mt-1">
                      Meta: {getGoalTitle(task.goalId)}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700">
            Concluídas ({completedTasks.length})
          </h3>
          
          <div className="space-y-2">
            {completedTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg opacity-75"
              >
                <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-gray-600 line-through text-sm">{task.text}</p>
                  {task.goalId && (
                    <p className="text-xs text-green-600 mt-1">
                      Meta: {getGoalTitle(task.goalId)}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskPanel;