import React from 'react';
import { BarChart3, Clock, Target, TrendingUp, Calendar } from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import { useTimer } from '../contexts/TimerContext';

const StatsSection: React.FC = () => {
  const { tasks } = useTask();
  const { completedSessions, totalSessions } = useTimer();

  const completedTasks = tasks.filter(task => task.completed);
  const totalPomodoroPoints = tasks.reduce((sum, task) => sum + task.pomodoroPoints, 0);
  const totalFocusTime = totalPomodoroPoints * 25; // 25 minutes per Pomodoro

  const today = new Date();
  const todayTasks = tasks.filter(task => {
    const taskDate = new Date(task.createdAt);
    return taskDate.toDateString() === today.toDateString();
  });

  const todayCompleted = todayTasks.filter(task => task.completed).length;

  const stats = [
    {
      title: 'Tempo Total de Foco',
      value: `${totalFocusTime}m`,
      subtitle: `${Math.floor(totalFocusTime / 60)}h ${totalFocusTime % 60}m`,
      icon: Clock,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      title: 'Sessões Concluídas',
      value: completedSessions.toString(),
      subtitle: `${totalSessions} sessões totais`,
      icon: Target,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      title: 'Tarefas Concluídas',
      value: completedTasks.length.toString(),
      subtitle: `${todayCompleted} hoje`,
      icon: BarChart3,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      title: 'Pontuação de Produtividade',
      value: Math.round((completedTasks.length / Math.max(tasks.length, 1)) * 100).toString() + '%',
      subtitle: `${tasks.length} tarefas totais`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
  ];

  const recentTasks = tasks
    .filter(task => task.completed && task.completedAt)
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-2">
        <BarChart3 className="w-6 h-6 text-purple-600" />
        <h1 className="text-2xl font-bold text-gray-800">Análise de Produtividade</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <h3 className="font-medium text-gray-700">{stat.title}</h3>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.subtitle}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center space-x-2 mb-6">
            <Calendar className="w-5 h-5 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-800">Tarefas Concluídas Recentemente</h2>
          </div>
          
          {recentTasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Nenhuma tarefa concluída ainda</p>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-green-50/50 rounded-lg border border-green-100">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{task.text}</p>
                    <p className="text-sm text-gray-600">
                      {task.completedAt?.toLocaleDateString('pt-BR')} • {task.pomodoroPoints} Pomodoro{task.pomodoroPoints !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-green-600">
                    <Target className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Task Distribution */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Distribuição de Tarefas</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Tarefas Ativas</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full"
                    style={{ width: `${Math.max((tasks.length - completedTasks.length) / Math.max(tasks.length, 1) * 100, 5)}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {tasks.length - completedTasks.length}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Tarefas Concluídas</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${Math.max(completedTasks.length / Math.max(tasks.length, 1) * 100, 5)}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {completedTasks.length}
                </span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Taxa de Sucesso</span>
                <span className="font-medium text-gray-900">
                  {Math.round((completedTasks.length / Math.max(tasks.length, 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h2 className="text-xl font-semibold text-gray-800">Insights de Performance</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-purple-50/50 rounded-lg border border-purple-100">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {totalPomodoroPoints > 0 ? Math.round(totalFocusTime / totalPomodoroPoints) : 25}m
            </div>
            <div className="text-sm text-purple-700">Duração Média da Sessão</div>
          </div>
          
          <div className="text-center p-4 bg-blue-50/50 rounded-lg border border-blue-100">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {tasks.length > 0 ? Math.round(totalPomodoroPoints / tasks.length * 10) / 10 : 0}
            </div>
            <div className="text-sm text-blue-700">Média Pomodoros/Tarefa</div>
          </div>
          
          <div className="text-center p-4 bg-green-50/50 rounded-lg border border-green-100">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {Math.round((completedSessions / Math.max(totalSessions, 1)) * 100)}%
            </div>
            <div className="text-sm text-green-700">Taxa de Conclusão</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;