import React from 'react'
import { Play, Music2, Link2 } from 'lucide-react'

function Playlist({ songs, currentIndex, onTrackSelect }) {
  return (
    <div className="glass rounded-3xl p-8">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Music2 className="w-6 h-6" />
        Queue
      </h3>

      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-4">
        {songs.map((song, index) => (
          <div
            key={song.id}
            onClick={() => onTrackSelect(index)}
            className={`group p-4 rounded-2xl cursor-pointer transition-all transform hover:scale-105 ${
              index === currentIndex
                ? 'bg-white/30 shadow-lg border border-white/40'
                : 'bg-white/10 hover:bg-white/20 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              {/* Index / Play Icon */}
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                {index === currentIndex ? (
                  <Play className="w-5 h-5 text-white fill-white" />
                ) : (
                  <span className="text-white/70 font-semibold text-sm">{index + 1}</span>
                )}
              </div>

              {/* Song Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-semibold truncate group-hover:text-white/90 transition-colors">
                  {song.title}
                </h4>
                <p className="text-white/60 text-sm truncate">{song.artist}</p>
              </div>

              {/* Duration */}
              <div className="text-white/60 text-sm font-medium flex-shrink-0">
                {song.duration}
              </div>

              {/* Spotify Link */}
              <a
                href={song.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/30 transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
              >
                <Link2 className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Playlist
