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
  const [showPlayer, setShowPlayer] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempPlaylistUrl.trim()) {
      setPlaylistUrl(tempPlaylistUrl);
      setShowPlayer(true);
    }
  };

  const getEmbedUrl = (url: string) => {
    // YouTube Music
    if (url.includes('music.youtube.com')) {
      const videoId = url.match(/[?&]v=([^&]+)/)?.[1];
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`;
      }
    }
    
    // YouTube regular
    if (url.includes('youtube.com/watch')) {
      const videoId = url.match(/[?&]v=([^&]+)/)?.[1];
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`;
      }
    }
    
    // YouTube playlist
    if (url.includes('youtube.com/playlist')) {
      const playlistId = url.match(/[?&]list=([^&]+)/)?.[1];
      if (playlistId) {
        return `https://www.youtube.com/embed/videoseries?list=${playlistId}&autoplay=1&loop=1`;
      }
    }
    
    // Spotify
    if (url.includes('spotify.com')) {
      const spotifyId = url.match(/spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
      if (spotifyId) {
        return `https://open.spotify.com/embed/${spotifyId[1]}/${spotifyId[2]}?utm_source=generator&theme=0`;
      }
    }
    
    return null;
  };

  const embedUrl = playlistUrl ? getEmbedUrl(playlistUrl) : null;
  const isValidUrl = embedUrl !== null;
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
            placeholder="Insira o link da sua playlist (Spotify, YouTube ou YouTube Music)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          
          <div className="flex space-x-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Incorporar Playlist
            </button>
            
            {showPlayer && (
              <button
                type="button"
                onClick={() => setShowPlayer(!showPlayer)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                {showPlayer ? 'Ocultar' : 'Mostrar'} Player
              </button>
            )}
          </div>
        </form>

        {playlistUrl && !isValidUrl && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">
              ⚠️ URL não suportada. Use links do Spotify, YouTube ou YouTube Music.
            </p>
          </div>
        )}

        {playlistUrl && isValidUrl && !showPlayer && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm">
              ✓ Playlist incorporada! Clique em "Mostrar Player" para visualizar.
            </p>
          </div>
        )}

        {/* Embedded Player */}
        {showPlayer && embedUrl && (
          <div className="mt-4">
            <div className="bg-gray-100 rounded-lg p-4">
              <iframe
                src={embedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-lg"
                title="Music Player"
              ></iframe>
            </div>
            <div className="mt-2 text-center">
              <p className="text-sm text-gray-600">
                Player incorporado • A música tocará automaticamente quando disponível
              </p>
            </div>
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