import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: 'short' | 'medium' | 'long';
  createdAt: Date;
}

interface GoalContextType {
  goals: Goal[];
  addGoal: (title: string, description: string, type: 'short' | 'medium' | 'long') => void;
  deleteGoal: (id: string) => void;
  getGoalsByType: (type: 'short' | 'medium' | 'long') => Goal[];
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export const useGoal = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoal must be used within a GoalProvider');
  }
  return context;
};

export const GoalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const { user } = useAuth();

  const addGoal = (title: string, description: string, type: 'short' | 'medium' | 'long') => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      title,
      description,
      type,
      createdAt: new Date(),
    };
    setGoals(prev => [newGoal, ...prev]);
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== id));
  };

  const getGoalsByType = (type: 'short' | 'medium' | 'long') => {
    return goals.filter(goal => goal.type === type);
  };

  // Carregar metas do localStorage quando o usuário mudar
  useEffect(() => {
    if (user) {
      const savedGoals = localStorage.getItem(`focusflow-goals-${user.id}`);
      if (savedGoals) {
        const parsedGoals = JSON.parse(savedGoals).map((goal: any) => ({
          ...goal,
          createdAt: new Date(goal.createdAt),
        }));
        setGoals(parsedGoals);
      }
    }
  }, [user]);

  // Salvar metas no localStorage quando mudarem
  useEffect(() => {
    if (user) {
      localStorage.setItem(`focusflow-goals-${user.id}`, JSON.stringify(goals));
    }
  }, [goals, user]);

  return (
    <GoalContext.Provider
      value={{
        goals,
        addGoal,
        deleteGoal,
        getGoalsByType,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};