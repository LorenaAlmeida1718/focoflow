import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  goalId?: string;
  createdAt: Date;
  completedAt?: Date;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (text: string, goalId?: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  getTodayTasks: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { user } = useAuth();

  const addTask = (text: string, goalId?: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      goalId,
      createdAt: new Date(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed, completedAt: !task.completed ? new Date() : undefined }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getTodayTasks = () => {
    const today = new Date();
    return tasks.filter(task => {
      const taskDate = new Date(task.createdAt);
      return taskDate.toDateString() === today.toDateString();
    });
  };

  // Carregar tarefas do localStorage quando o usuário mudar
  useEffect(() => {
    if (user) {
      const savedTasks = localStorage.getItem(`focusflow-tasks-${user.id}`);
      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        }));
        setTasks(parsedTasks);
      }
    }
  }, [user]);

  // Salvar tarefas no localStorage quando mudarem
  useEffect(() => {
    if (user) {
      localStorage.setItem(`focusflow-tasks-${user.id}`, JSON.stringify(tasks));
    }
  }, [tasks, user]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        getTodayTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};