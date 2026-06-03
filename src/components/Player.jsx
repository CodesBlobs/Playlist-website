import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, Link2, Music2 } from 'lucide-react'

function Player({ currentTrack, allSongs, currentIndex, onTrackChange }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const audioRef = useRef(null)

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % allSongs.length
    onTrackChange(nextIndex)
    setIsPlaying(true)
  }

  const handlePrev = () => {
    const prevIndex = currentIndex === 0 ? allSongs.length - 1 : currentIndex - 1
    onTrackChange(prevIndex)
    setIsPlaying(true)
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setCurrentTime(0)
      handleNext()
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [currentIndex, allSongs, handleNext])

  useEffect(() => {
    if (audioRef.current && currentTrack.preview_url) {
      audioRef.current.src = currentTrack.preview_url
      setCurrentTime(0)
      if (isPlaying) {
        audioRef.current.play().catch(() => {})
      }
    }
  }, [currentTrack.preview_url, currentIndex, isPlaying])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {
          console.log('Playback failed - demo mode. Add a valid audio URL to the song object.')
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const formatTime = (time) => {
    if (!time) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
  }

  const handleProgressChange = (e) => {
    const newTime = (e.target.value / 100) * duration
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  return (
    <div className="glass rounded-3xl p-8 text-white sticky top-8">
      {/* Album Art */}
      <div className="mb-6">
        <div className="relative overflow-hidden rounded-2xl mb-4 bg-gradient-to-br from-purple-400 to-pink-600 shadow-2xl aspect-square">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center hidden">
            <Music2 className="w-16 h-16 text-white/50" />
          </div>
        </div>
      </div>

      {/* Track Info */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold mb-2 truncate">{currentTrack.title}</h2>
        <p className="text-white/70 truncate">{currentTrack.artist}</p>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        crossOrigin="anonymous"
        src={currentTrack.preview_url || ''}
      />

      {/* Progress Bar */}
      <div className="mb-4">
        <input
          type="range"
          min="0"
          max="100"
          value={duration ? (currentTime / duration) * 100 : 0}
          onChange={handleProgressChange}
          className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
        />
        <div className="flex justify-between text-xs text-white/60 mt-2">
          <span>{formatTime(currentTime)}</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full hover:bg-white/20 transition-all transform hover:scale-110"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        <button
          onClick={handlePlayPause}
          className="p-4 rounded-full bg-white/30 hover:bg-white/40 transition-all transform hover:scale-110 shadow-lg"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8" />
          ) : (
            <Play className="w-8 h-8 ml-1" />
          )}
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full hover:bg-white/20 transition-all transform hover:scale-110"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      {/* Volume Control */}
      <div className="mb-6 flex items-center gap-3">
        <Volume2 className="w-4 h-4 text-white/60" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
        />
      </div>

      {/* External Links */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href={currentTrack.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm font-medium"
        >
          <Link2 className="w-4 h-4" />
          Spotify
        </a>
        <a
          href={currentTrack.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm font-medium"
        >
          <Link2 className="w-4 h-4" />
          YouTube
        </a>
      </div>
    </div>
  )
}

export default Player
