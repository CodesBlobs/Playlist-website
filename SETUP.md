# 🎵 Beautiful Playlist Website

A stunning glassmorphism-styled playlist website built with React, featuring an embedded audio player and links to Spotify & YouTube Music.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## 🎨 Features

- **Glassmorphism Design** - Beautiful frosted glass effect UI
- **Embedded Audio Player** - Play songs directly in the browser
- **Lucide React Icons** - Beautiful, customizable icons
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Spotify & YouTube Links** - Direct links to play on external platforms
- **Smooth Animations** - Fade-in and slide-up effects
- **Volume Control** - Adjust playback volume
- **Progress Bar** - Seek through tracks
- **Queue Management** - Click any song to play it

## 📝 How to Add Your Songs

Edit the `songs` array in `src/App.jsx` and update each song object:

```javascript
{
  id: 1,
  title: 'Your Song Title',
  artist: 'Artist Name',
  duration: '3:45',
  cover: 'URL_TO_ALBUM_ART', // Direct image URL
  spotifyUrl: 'https://open.spotify.com/track/TRACK_ID',
  youtubeUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
  audioUrl: 'https://example.com/song.mp3' // Optional: for embedded playback
}
```

### Where to find URLs:
- **Spotify:** Right-click song → Share → Copy song link
- **YouTube Music:** Share button → Copy link
- **Album Art:** Use the album's image URL from Spotify or find a music cover API

## 🎛️ Customization

### Change the Gradient Background
Edit `src/index.css`:
```css
body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adjust Color Scheme
Edit `tailwind.config.js` to extend colors and customize the glass effect.

### Modify Layout
- **Player Position:** Edit the grid in `src/App.jsx`
- **Playlist Size:** Adjust `max-h-[600px]` in `src/components/Playlist.jsx`

## 🔧 Available Scripts

- `npm run dev` - Start dev server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📦 Dependencies

- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite** - Next-generation build tool

## 💡 Tips

1. **Add Audio Files:** If you have your own audio files, add an `audioUrl` property to each song
2. **Custom Images:** Use services like Unsplash, Pexels, or album art APIs for cover images
3. **Mobile Optimized:** The layout automatically adapts to smaller screens
4. **Dark Mode:** The glassmorphism effect looks great on both light and dark backgrounds

## 🎯 Next Steps

1. Replace placeholder songs with your actual playlist
2. Add proper Spotify and YouTube Music links
3. Customize the gradient background to match your vibe
4. Deploy to Vercel, Netlify, or any static host

Enjoy your beautiful playlist! 🎧
