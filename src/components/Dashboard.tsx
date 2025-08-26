import React from 'react';
import { BarChart3, Clock, Target, TrendingUp, Calendar } from 'lucide-react';
import { useTimer } from '../contexts/TimerContext';
import { useTask } from '../contexts/TaskContext';

const Dashboard: React.FC = () => {
  const { totalFocusTime, completedSessions, getWeeklyData, getMonthlyData, getCompletionStats } = useTimer();
  const { tasks } = useTask();

  const weeklyData = getWeeklyData();
  const monthlyData = getMonthlyData();
  const completionStats = getCompletionStats();
  
  const completedTasks = tasks.filter(task => task.completed);
  const completionPercentage = Math.round((completionStats.completed / completionStats.total) * 100);

  const getDayName = (dateString: string) => {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return days[new Date(dateString).getDay()];
  };

  const maxWeeklyMinutes = Math.max(...weeklyData.map(d => d.focusMinutes), 1);
  const maxMonthlyMinutes = Math.max(...monthlyData.map(d => d.focusMinutes), 1);

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-2">
        <BarChart3 className="w-6 h-6 text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-900">Dashboard de Produtividade</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-medium text-gray-700">Tempo Total de Foco</h3>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{totalFocusTime}m</div>
            <div className="text-sm text-gray-600">{Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-700">Sessões Concluídas</h3>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{completedSessions}</div>
            <div className="text-sm text-gray-600">sessões de 25 minutos</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-medium text-gray-700">Tarefas Concluídas</h3>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{completedTasks.length}</div>
            <div className="text-sm text-gray-600">de {tasks.length} tarefas</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="font-medium text-gray-700">Taxa de Conclusão</h3>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{completionPercentage}%</div>
            <div className="text-sm text-gray-600">tarefas concluídas</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Analysis */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Calendar className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-900">Análise Diária</h2>
          </div>
          
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={day.date} className="flex items-center space-x-3">
                <div className="w-8 text-sm text-gray-600 font-medium">
                  {getDayName(day.date)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{day.focusMinutes} min</span>
                    <span className="text-xs text-gray-500">{day.sessions} sessões</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${(day.focusMinutes / maxWeeklyMinutes) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completion Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Target className="w-5 h-5 text-green-500" />
            <h2 className="text-xl font-semibold text-gray-900">Gráfico de Conclusão</h2>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-gray-200"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${completionPercentage * 2.51} 251`}
                  className="text-green-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold text-gray-900">{completionPercentage}%</div>
                <div className="text-sm text-gray-600">Concluídas</div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Concluídas</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{completedTasks.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                <span className="text-sm text-gray-700">Pendentes</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{tasks.length - completedTasks.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-purple-500" />
          <h2 className="text-xl font-semibold text-gray-900">Evolução Mensal</h2>
        </div>
        
        <div className="h-64 flex items-end space-x-1">
          {monthlyData.slice(-28).map((day, index) => (
            <div
              key={day.date}
              className="flex-1 flex flex-col items-center"
              title={`${new Date(day.date).toLocaleDateString('pt-BR')}: ${day.focusMinutes} min`}
            >
              <div
                className="w-full bg-purple-500 rounded-t transition-all hover:bg-purple-600"
                style={{ 
                  height: `${Math.max((day.focusMinutes / maxMonthlyMinutes) * 200, 2)}px`,
                  minHeight: day.focusMinutes > 0 ? '4px' : '2px'
                }}
              ></div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Últimos 28 dias • Passe o mouse sobre as barras para ver detalhes
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;