import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Music, ExternalLink } from 'lucide-react';
import { useTimer } from '../contexts/TimerContext';

const TimerSection: React.FC = () => {
  const {
    isRunning,
    timeLeft,
    currentPhase,
    playlistUrl,
    setPlaylistUrl,
    startTimer,
    pauseTimer,
    resetTimer,
  } = useTimer();

  const [tempPlaylistUrl, setTempPlaylistUrl] = useState(playlistUrl);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaylistUrl(tempPlaylistUrl);
  };

  const isValidUrl = (url: string) => {
    return url.includes('spotify.com') || url.includes('youtube.com') || url.includes('music.youtube.com');
  };

  return (
    <div className="space-y-6">
      {/* Music Player */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Music className="w-5 h-5 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-900">Reprodutor de Música</h3>
        </div>
        
        <form onSubmit={handlePlaylistSubmit} className="space-y-3">
          <input
            type="url"
            value={tempPlaylistUrl}
            onChange={(e) => setTempPlaylistUrl(e.target.value)}
            placeholder="Insira o link da sua playlist (Spotify ou YouTube Music)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          
          <div className="flex space-x-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Definir Playlist
            </button>
            
            {playlistUrl && isValidUrl(playlistUrl) && (
              <a
                href={playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm flex items-center space-x-1"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Abrir</span>
              </a>
            )}
          </div>
        </form>

        {playlistUrl && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm">
              ✓ Playlist configurada! A música começará quando você iniciar o cronômetro.
            </p>
          </div>
        )}
      </div>

      {/* Timer */}
      <div className={`rounded-xl shadow-sm border-2 p-8 transition-all ${
        currentPhase === 'focus' 
          ? 'bg-white border-blue-200' 
          : 'bg-orange-50 border-orange-200'
      }`}>
        <div className="text-center space-y-6">
          {/* Timer Display */}
          <div className="space-y-2">
            <div className={`text-6xl md:text-8xl font-mono font-bold ${
              currentPhase === 'focus' ? 'text-gray-900' : 'text-orange-600'
            }`}>
              {formatTime(timeLeft)}
            </div>
            <div className={`text-lg font-medium ${
              currentPhase === 'focus' ? 'text-blue-600' : 'text-orange-600'
            }`}>
              {currentPhase === 'focus' ? 'Sessão de Foco' : 'Tempo de Descanso'}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={resetTimer}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Resetar"
            >
              <RotateCcw className="w-6 h-6 text-gray-600" />
            </button>

            <button
              onClick={isRunning ? pauseTimer : startTimer}
              className={`p-4 rounded-full transition-all transform hover:scale-105 ${
                currentPhase === 'focus'
                  ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg'
              }`}
            >
              {isRunning ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
            </button>

            <div className="w-12 h-12"></div> {/* Spacer for symmetry */}
          </div>

          {/* Phase Indicator */}
          <div className="flex justify-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${
              currentPhase === 'focus' ? 'bg-blue-500' : 'bg-gray-300'
            }`}></div>
            <div className={`w-3 h-3 rounded-full ${
              currentPhase === 'break' ? 'bg-orange-500' : 'bg-gray-300'
            }`}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerSection;