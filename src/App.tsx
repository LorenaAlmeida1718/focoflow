import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { GoalProvider } from './contexts/GoalContext';
import { TimerProvider } from './contexts/TimerContext';
import LoginScreen from './components/LoginScreen';
import MainApp from './components/MainApp';
import { useAuth } from './contexts/AuthContext';

function AppContent() {
  const { user } = useAuth();

  if (!user) {
    return <LoginScreen />;
  }

  return <MainApp />;
}

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <GoalProvider>
          <TimerProvider>
            <div className="min-h-screen bg-gray-50">
              <AppContent />
            </div>
          </TimerProvider>
        </GoalProvider>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;