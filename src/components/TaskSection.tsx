import React, { useState } from 'react';
import { Plus, Check, Trash2, Clock, Target } from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import { useTimer } from '../contexts/TimerContext';

const TaskSection: React.FC = () => {
  const [newTaskText, setNewTaskText] = useState('');
  const { tasks, addTask, toggleTask, deleteTask, addPomodoroPoint } = useTask();
  const { completedSessions } = useTimer();

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText.trim());
      setNewTaskText('');
    }
  };

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  // Add Pomodoro point to active task when session completes
  React.useEffect(() => {
    const activeTask = activeTasks[0];
    if (activeTask && completedSessions > 0) {
      addPomodoroPoint(activeTask.id);
    }
  }, [completedSessions]);

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20 h-fit">
      <div className="flex items-center space-x-2 mb-6">
        <Target className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold text-gray-800">Tarefas</h2>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Adicionar nova tarefa..."
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Active Tasks */}
      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
          Ativas ({activeTasks.length})
        </h3>
        {activeTasks.length === 0 ? (
          <p className="text-gray-500 text-sm italic">Nenhuma tarefa ativa</p>
        ) : (
          activeTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center space-x-3 p-3 bg-white/50 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className="flex-shrink-0 w-5 h-5 border-2 border-purple-300 rounded-full hover:border-purple-500 transition-colors"
              />
              
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 truncate">{task.text}</p>
                {task.pomodoroPoints > 0 && (
                  <div className="flex items-center space-x-1 mt-1">
                    <Clock className="w-3 h-3 text-purple-500" />
                    <span className="text-xs text-purple-600">
                      {task.pomodoroPoints} Pomodoro{task.pomodoroPoints !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            Concluídas ({completedTasks.length})
          </h3>
          {completedTasks.slice(0, 5).map((task) => (
            <div
              key={task.id}
              className="flex items-center space-x-3 p-3 bg-green-50/50 rounded-lg border border-green-100 opacity-75"
            >
              <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 line-through truncate">{task.text}</p>
                {task.pomodoroPoints > 0 && (
                  <div className="flex items-center space-x-1 mt-1">
                    <Clock className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-600">
                      {task.pomodoroPoints} Pomodoro{task.pomodoroPoints !== 1 ? 's' : ''}
                    </span>
                  </div>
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
  );
};

export default TaskSection;