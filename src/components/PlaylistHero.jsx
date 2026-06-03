import { Music } from 'lucide-react'
import AlbumCover from './AlbumCover'

export default function PlaylistHero({ trackCount = 17 }) {
  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Album Cover */}
        <div className="animate-slide-up">
          <div className="w-full aspect-square max-w-sm mx-auto">
            <AlbumCover />
          </div>
        </div>

        {/* Playlist Info */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Music className="w-8 h-8 text-white" />
                <h1 className="text-5xl font-bold text-white drop-shadow-lg">
                  My Playlist
                </h1>
              </div>
              <p className="text-white/80 text-lg">
                {trackCount} amazing tracks curated for your listening pleasure
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-400">
                  {trackCount}
                </div>
                <p className="text-white/70 text-sm mt-1">Tracks</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-400">
                  ~60
                </div>
                <p className="text-white/70 text-sm mt-1">Minutes</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-400">
                  Mixed
                </div>
                <p className="text-white/70 text-sm mt-1">Genre</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/70 leading-relaxed">
              A carefully curated collection featuring timeless classics and modern hits.
              From rock legends to indie innovators, this playlist spans decades and genres.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
