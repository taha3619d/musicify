import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

interface Song {
  id: number;
  title: string;
  artist: string;
  cover: string;
}

const sampleSongs: Song[] = [
  {
    id: 1,
    title: "Summer Breeze",
    artist: "Chill Vibes",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    title: "Mountain Echo",
    artist: "Nature Sounds",
    cover: "https://images.unsplash.com/photo-1519138130-85a949fdcb4f?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 3,
    title: "Urban Dreams",
    artist: "City Lights",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80"
  }
];

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song>(sampleSongs[0]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-800 text-white">
      {/* Sidebar */}
      <div className="flex h-screen">
        <div className="w-64 bg-black p-6">
          <h1 className="text-2xl font-bold mb-8">Musicify</h1>
          <nav className="space-y-4">
            <a href="#" className="block text-gray-300 hover:text-white">Home</a>
            <a href="#" className="block text-gray-300 hover:text-white">Search</a>
            <a href="#" className="block text-gray-300 hover:text-white">Library</a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-auto">
          <h2 className="text-2xl font-bold mb-6">Recently Played</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sampleSongs.map((song) => (
              <div 
                key={song.id}
                onClick={() => setCurrentSong(song)}
                className="bg-zinc-800/50 p-4 rounded-lg cursor-pointer hover:bg-zinc-700/50 transition"
              >
                <img 
                  src={song.cover} 
                  alt={song.title}
                  className="w-full aspect-square object-cover rounded-md mb-4"
                />
                <h3 className="font-semibold">{song.title}</h3>
                <p className="text-gray-400">{song.artist}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-4">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          {/* Current Song Info */}
          <div className="flex items-center space-x-4">
            <img 
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-14 h-14 rounded"
            />
            <div>
              <h4 className="font-medium">{currentSong.title}</h4>
              <p className="text-sm text-gray-400">{currentSong.artist}</p>
            </div>
          </div>

          {/* Player Controls */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-400 hover:text-white">
              <SkipBack size={20} />
            </button>
            <button 
              onClick={handlePlayPause}
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button className="text-gray-400 hover:text-white">
              <SkipForward size={20} />
            </button>
          </div>

          {/* Volume */}
          <div className="flex items-center space-x-2">
            <Volume2 size={20} className="text-gray-400" />
            <div className="w-24 h-1 bg-gray-600 rounded-full">
              <div className="w-1/2 h-full bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;