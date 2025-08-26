import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

interface SessionData {
  date: string;
  focusMinutes: number;
  sessions: number;
}

interface TimerContextType {
  isRunning: boolean;
  timeLeft: number;
  currentPhase: 'focus' | 'break';
  totalFocusTime: number;
  completedSessions: number;
  playlistUrl: string;
  setPlaylistUrl: (url: string) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  getWeeklyData: () => SessionData[];
  getMonthlyData: () => SessionData[];
  getCompletionStats: () => { completed: number; total: number };
}

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

const FOCUS_TIME = 25 * 60; // 25 minutos
const BREAK_TIME = 5 * 60; // 5 minutos

export const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [currentPhase, setCurrentPhase] = useState<'focus' | 'break'>('focus');
  const [totalFocusTime, setTotalFocusTime] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [sessionData, setSessionData] = useState<SessionData[]>([]);
  const { user } = useAuth();

  const startTimer = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pauseTimer = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setCurrentPhase('focus');
    setTimeLeft(FOCUS_TIME);
  }, []);

  const saveSessionData = useCallback((focusMinutes: number) => {
    const today = new Date().toISOString().split('T')[0];
    setSessionData(prev => {
      const existingIndex = prev.findIndex(data => data.date === today);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          focusMinutes: updated[existingIndex].focusMinutes + focusMinutes,
          sessions: updated[existingIndex].sessions + 1,
        };
        return updated;
      } else {
        return [...prev, { date: today, focusMinutes, sessions: 1 }];
      }
    });
  }, []);

  const getWeeklyData = useCallback(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const data = sessionData.find(d => d.date === date);
      return data || { date, focusMinutes: 0, sessions: 0 };
    });
  }, [sessionData]);

  const getMonthlyData = useCallback(() => {
    const last4Weeks = Array.from({ length: 28 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last4Weeks.map(date => {
      const data = sessionData.find(d => d.date === date);
      return data || { date, focusMinutes: 0, sessions: 0 };
    });
  }, [sessionData]);

  const getCompletionStats = useCallback(() => {
    const totalSessions = sessionData.reduce((sum, data) => sum + data.sessions, 0);
    const completedSessions = sessionData.reduce((sum, data) => sum + data.sessions, 0);
    return { completed: completedSessions, total: Math.max(totalSessions, 1) };
  }, [sessionData]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      
      if (currentPhase === 'focus') {
        // Sessão de foco concluída
        setCompletedSessions(prev => prev + 1);
        setTotalFocusTime(prev => prev + 25);
        saveSessionData(25);
        
        // Mostrar notificação
        if (Notification.permission === 'granted') {
          new Notification('Sessão de Foco Concluída!', {
            body: 'Hora do descanso.',
            icon: '/vite.svg'
          });
        }
        
        // Mudar para pausa
        setCurrentPhase('break');
        setTimeLeft(BREAK_TIME);
      } else {
        // Pausa concluída
        if (Notification.permission === 'granted') {
          new Notification('Pausa Concluída!', {
            body: 'Hora de voltar ao foco.',
            icon: '/vite.svg'
          });
        }
        
        // Voltar ao foco
        setCurrentPhase('focus');
        setTimeLeft(FOCUS_TIME);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, currentPhase, saveSessionData]);

  // Solicitar permissão para notificações
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Carregar dados do localStorage quando o usuário mudar
  useEffect(() => {
    if (user) {
      const savedData = localStorage.getItem(`focusflow-timer-${user.id}`);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        setTotalFocusTime(parsed.totalFocusTime || 0);
        setCompletedSessions(parsed.completedSessions || 0);
        setSessionData(parsed.sessionData || []);
        setPlaylistUrl(parsed.playlistUrl || '');
      }
    }
  }, [user]);

  // Salvar dados no localStorage quando mudarem
  useEffect(() => {
    if (user) {
      const dataToSave = {
        totalFocusTime,
        completedSessions,
        sessionData,
        playlistUrl,
      };
      localStorage.setItem(`focusflow-timer-${user.id}`, JSON.stringify(dataToSave));
    }
  }, [totalFocusTime, completedSessions, sessionData, playlistUrl, user]);

  return (
    <TimerContext.Provider
      value={{
        isRunning,
        timeLeft,
        currentPhase,
        totalFocusTime,
        completedSessions,
        playlistUrl,
        setPlaylistUrl,
        startTimer,
        pauseTimer,
        resetTimer,
        getWeeklyData,
        getMonthlyData,
        getCompletionStats,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};