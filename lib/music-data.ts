export interface Song {
  id: string
  title: string
  artist: string
  duration: number
  coverUrl: string
  audioUrl: string
}

export const songs: Song[] = [
  {
    id: "1",
    title: "Kill Bill",
    artist: "SZA",
    duration: 225, // 3:45
    coverUrl: "/sza-sos-album.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "2",
    title: "Flowers",
    artist: "Miley Cyrus",
    duration: 200,
    coverUrl: "/flowers-album-cover.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "3",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    duration: 180,
    coverUrl: "/anti-hero-album-cover.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
]
