import React, { useState } from 'react';
import { Music, Youtube, Play, Pause, ExternalLink, LogIn, Volume2 } from 'lucide-react';

const MusicSection: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<'youtube' | 'spotify' | 'youtube-music' | 'embedded'>('embedded');
  const [searchQuery, setSearchQuery] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('');

  const platforms = [
    { id: 'embedded', name: 'Player Integrado', icon: Volume2, color: 'bg-teal-500' },
    { id: 'spotify', name: 'Spotify', icon: Music, color: 'bg-green-500' },
    { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'bg-red-500' },
    { id: 'youtube-music', name: 'YT Music', icon: Music, color: 'bg-orange-500' },
  ];

  const handlePlatformSelect = (platform: 'youtube' | 'spotify' | 'youtube-music' | 'embedded') => {
    setSelectedPlatform(platform);
  };

  const handleConnect = () => {
    if (selectedPlatform === 'embedded') {
      setIsConnected(true);
      setCurrentTrack('Lo-fi Hip Hop - Beats para Estudar');
    } else {
      // Simular conexão com plataforma externa
      setIsConnected(true);
      setCurrentTrack(`Conectado ao ${platforms.find(p => p.id === selectedPlatform)?.name}`);
    }
  };

  const suggestedPlaylists = [
    'Lo-fi Hip Hop',
    'Música para Foco',
    'Ambiente de Estudo',
    'Sons da Natureza',
    'Clássico para Concentração',
    'Rock Instrumental',
  ];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex items-center space-x-2 mb-6">
        <Music className="w-5 h-5 text-teal-600" />
        <h2 className="text-xl font-semibold text-gray-800">Música para Foco</h2>
      </div>

      {/* Platform Selection */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <button
              key={platform.id}
              onClick={() => handlePlatformSelect(platform.id as any)}
              className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                selectedPlatform === platform.id
                  ? `${platform.color} text-white shadow-lg`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-medium">{platform.name}</span>
            </button>
          );
        })}
      </div>

      {/* Connection Status */}
      {!isConnected ? (
        <div className="mb-4">
          <button
            onClick={handleConnect}
            className="w-full px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors flex items-center justify-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            <span>
              {selectedPlatform === 'embedded' 
                ? 'Ativar Player Integrado' 
                : `Conectar ao ${platforms.find(p => p.id === selectedPlatform)?.name}`
              }
            </span>
          </button>
        </div>
      ) : (
        <div className="mb-4">
          {/* Music Player */}
          <div className="bg-white/50 rounded-lg p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{currentTrack}</p>
                <p className="text-xs text-gray-600">Tocando agora</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-colors">
                  <Play className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-1 mb-2">
              <div className="bg-teal-500 h-1 rounded-full w-1/3"></div>
            </div>
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>1:23</span>
              <span>3:45</span>
            </div>
          </div>
          
          {/* Search Input */}
          <div className="mt-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar música..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white/50"
            />
          </div>
        </div>
      )}

      {/* Suggested Playlists */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-3">Playlists Sugeridas</h3>
        <div className="grid grid-cols-2 gap-2">
          {suggestedPlaylists.map((playlist) => (
            <button
              key={playlist}
              onClick={() => {
                setSearchQuery(playlist);
                if (isConnected) {
                  setCurrentTrack(playlist);
                }
              }}
              className="text-left p-3 bg-white/50 rounded-lg border border-gray-100 hover:border-teal-300 hover:shadow-sm transition-all text-sm"
            >
              {playlist}
            </button>
          ))}
        </div>
      </div>

      {/* Integration Info */}
      {!isConnected && (
        <div className="mt-4 p-3 bg-blue-50/50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-700">
            <strong>Dica:</strong> Use o Player Integrado para uma experiência completa dentro do app, 
            ou conecte suas contas do Spotify/YouTube para sincronizar suas playlists.
          </p>
        </div>
      )}
    </div>
  );
};

export default MusicSection;