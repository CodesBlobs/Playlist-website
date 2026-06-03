import React, { useState, useEffect } from 'react'
import Playlist from './components/Playlist'
import Player from './components/Player'
import PlaylistHero from './components/PlaylistHero'

function App() {
  const [songs, setSongs] = useState([
    {
      id: 1,
      title: "Don't Stop Me Now",
      artist: 'Queen',
      duration: '3:45',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/43DHLzDkncpby82Po5jlOZ',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '43DHLzDkncpby82Po5jlOZ',
    },
    {
      id: 2,
      title: 'Highway to Hell',
      artist: 'AC/DC',
      duration: '4:12',
      cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/2zYzyRzz6pRmhPzyfMEC8s',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '2zYzyRzz6pRmhPzyfMEC8s',
    },
    {
      id: 3,
      title: 'Lose Control',
      artist: 'Teddy Swims',
      duration: '3:28',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/6usohdchdzW9oML7VC4Uhk',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '6usohdchdzW9oML7VC4Uhk',
    },
    {
      id: 4,
      title: 'Riders on the Storm',
      artist: 'The Doors',
      duration: '3:55',
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/14XWXWv5FoCbFzLksawpEe',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '14XWXWv5FoCbFzLksawpEe',
    },
    {
      id: 5,
      title: 'Space Song',
      artist: 'Beach House',
      duration: '4:03',
      cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/7H0ya83CMmgFcOhw0UB6ow',
      youtubeUrl: 'https://www.youtube.com/watch?v=wDv_oMJXZow',
      trackId: '7H0ya83CMmgFcOhw0UB6ow',
    },
    {
      id: 6,
      title: 'No Church In The Wild',
      artist: 'JAY-Z, Kanye West, Frank Ocean',
      duration: '3:32',
      cover: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/1jIfaHx4jUl1mqdig9wUra',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '1jIfaHx4jUl1mqdig9wUra',
    },
    {
      id: 7,
      title: 'Dust in the Wind',
      artist: 'Kansas',
      duration: '3:47',
      cover: 'https://images.unsplash.com/photo-1476440863528-4a5ef0db3e27?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/6zeE5tKyr8Nu882DQhhSQI',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '6zeE5tKyr8Nu882DQhhSQI',
    },
    {
      id: 8,
      title: 'Run Boy Run',
      artist: 'Woodkid',
      duration: '4:15',
      cover: 'https://images.unsplash.com/photo-1508700399922-7a21ae4b37c2?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/0boS4e6uXwp3zAvz1mLxZS',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '0boS4e6uXwp3zAvz1mLxZS',
    },
    {
      id: 9,
      title: 'Bury a friend',
      artist: 'Billie Eilish',
      duration: '3:41',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/4SSnFejRGlZikf02HLewEF',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '4SSnFejRGlZikf02HLewEF',
    },
    {
      id: 10,
      title: 'Way down We Go',
      artist: 'KALEO',
      duration: '3:53',
      cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/0y1QJc3SJVPKJ1OvFmFqe6',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '0y1QJc3SJVPKJ1OvFmFqe6',
    },
    {
      id: 11,
      title: 'The Killing Moon',
      artist: 'Echo & the Bunnymen',
      duration: '4:22',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/0cOf4csnt4DeXSkFmBjULw',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '0cOf4csnt4DeXSkFmBjULw',
    },
    {
      id: 12,
      title: 'My Body Is a Cage',
      artist: 'Arcade Fire',
      duration: '3:38',
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/3jzRn8NfDKrpjTBYebD44p',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '3jzRn8NfDKrpjTBYebD44p',
    },
    {
      id: 13,
      title: 'My Body Is a Cage',
      artist: 'Arcade Fire',
      duration: '3:49',
      cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/3jzRn8NfDKrpjTBYebD44p',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '3jzRn8NfDKrpjTBYebD44p',
    },
    {
      id: 14,
      title: 'Holocene',
      artist: 'Bon Iver',
      duration: '4:07',
      cover: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/6DESft0qm6RhoYf5wzeoGH',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '6DESft0qm6RhoYf5wzeoGH',
    },
    {
      id: 15,
      title: 'Novo Amor',
      artist: 'Novo Amor',
      duration: '3:44',
      cover: 'https://images.unsplash.com/photo-1476440863528-4a5ef0db3e27?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/artist/0rZp7G3gIH6WkyeXbrZnGi',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '3qK0WV2wfNDXl7BvE3ZRQJ',
    },
    {
      id: 16,
      title: 'Runaway',
      artist: 'AURORA',
      duration: '4:18',
      cover: 'https://images.unsplash.com/photo-1508700399922-7a21ae4b37c2?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/0TCmhnbMpw5zwPsTvlXTJi',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '0TCmhnbMpw5zwPsTvlXTJi',
    },
    {
      id: 17,
      title: 'Ends of the Earth',
      artist: 'Lord Huron',
      duration: '3:56',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
      spotifyUrl: 'https://open.spotify.com/track/0iMt8ZMe2BsNvsF9LFDOAn',
      youtubeUrl: 'https://www.youtube.com/watch?v=...',
      trackId: '0iMt8ZMe2BsNvsF9LFDOAn',
    },
  ])

  const [currentTrack, setCurrentTrack] = useState(0)

  useEffect(() => {
    const fetchDeezerPreviews = async () => {
      const updatedSongs = await Promise.all(
        songs.map(async (song) => {
          try {
            // Search Deezer for the song
            const response = await fetch(
              `https://api.deezer.com/search?q=${encodeURIComponent(
                song.title + ' ' + song.artist
              )}&limit=1`
            )

            if (response.ok) {
              const data = await response.json()
              const track = data.data?.[0]
              return {
                ...song,
                preview_url: track?.preview || null
              }
            }
            return song
          } catch (error) {
            return song
          }
        })
      )
      setSongs(updatedSongs)
    }

    // Only fetch once if preview_url is not already set
    if (songs.length > 0 && !songs[0].preview_url) {
      fetchDeezerPreviews()
    }
  }, [])

  return (
    <div className="min-h-screen w-full py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section with Album Cover */}
        <PlaylistHero trackCount={songs.length} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Player Section */}
          <div className="lg:col-span-1 animate-slide-up">
            <Player
              currentTrack={songs[currentTrack]}
              allSongs={songs}
              currentIndex={currentTrack}
              onTrackChange={setCurrentTrack}
            />
          </div>

          {/* Playlist Section */}
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <Playlist
              songs={songs}
              currentIndex={currentTrack}
              onTrackSelect={setCurrentTrack}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
