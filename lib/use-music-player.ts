"use client"

import { create } from "zustand"
import { songs, type Song } from "./music-data"

interface MusicPlayerState {
  currentSong: Song | null
  currentSongIndex: number
  isPlaying: boolean
  currentTime: number
  credits: number
  listeningTimeRemaining: number // in seconds
  songsChangedCount: number
  showAdModal: boolean
  showRewardModal: boolean
  adCountdown: number
  currentView: "home" | "player"

  setView: (view: "home" | "player") => void
  playSong: (song: Song) => void
  togglePlay: () => void
  nextSong: () => void
  previousSong: () => void
  setCurrentTime: (time: number) => void
  decrementListeningTime: () => void
  showAd: () => void
  closeAdModal: () => void
  startAdCountdown: () => void
  completeAd: () => void
  closeRewardModal: () => void
  watchMoreAds: () => void
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  currentSong: null,
  currentSongIndex: 0,
  isPlaying: false,
  currentTime: 0,
  credits: 0,
  listeningTimeRemaining: 30,
  songsChangedCount: 0,
  showAdModal: false,
  showRewardModal: false,
  adCountdown: 20,
  currentView: "home",

  setView: (view) => set({ currentView: view }),

  playSong: (song) => {
    const songIndex = songs.findIndex((s) => s.id === song.id)
    set({
      currentSong: song,
      currentSongIndex: songIndex,
      isPlaying: true,
      currentTime: 0,
      currentView: "player",
    })
  },

  togglePlay: () => {
    const state = get()

    if (!state.isPlaying && state.listeningTimeRemaining <= 0) {
      set({ showAdModal: true })
      return
    }

    set({ isPlaying: !state.isPlaying })
  },

  nextSong: () => {
    const state = get()
    const newCount = state.songsChangedCount + 1

    if (newCount % 3 === 0 && state.listeningTimeRemaining <= 0) {
      set({
        showAdModal: true,
        isPlaying: false,
        songsChangedCount: newCount,
      })
      return
    }

    const nextIndex = (state.currentSongIndex + 1) % songs.length
    set({
      currentSong: songs[nextIndex],
      currentSongIndex: nextIndex,
      currentTime: 0,
      songsChangedCount: newCount,
    })
  },

  previousSong: () => {
    const state = get()
    const newCount = state.songsChangedCount + 1

    if (newCount % 3 === 0 && state.listeningTimeRemaining <= 0) {
      set({
        showAdModal: true,
        isPlaying: false,
        songsChangedCount: newCount,
      })
      return
    }

    const prevIndex = state.currentSongIndex === 0 ? songs.length - 1 : state.currentSongIndex - 1
    set({
      currentSong: songs[prevIndex],
      currentSongIndex: prevIndex,
      currentTime: 0,
      songsChangedCount: newCount,
    })
  },

  setCurrentTime: (time) => set({ currentTime: time }),

  decrementListeningTime: () => {
    const state = get()
    if (state.isPlaying && state.listeningTimeRemaining > 0) {
      set({ listeningTimeRemaining: state.listeningTimeRemaining - 1 })
    }

    if (state.listeningTimeRemaining <= 0 && state.isPlaying) {
      set({ isPlaying: false, showAdModal: true })
    }
  },

  showAd: () => set({ showAdModal: true, isPlaying: false }),

  closeAdModal: () => set({ showAdModal: false }),

  startAdCountdown: () => {
    set({ adCountdown: 20 })
    const interval = setInterval(() => {
      const state = get()
      if (state.adCountdown > 0) {
        set({ adCountdown: state.adCountdown - 1 })
      } else {
        clearInterval(interval)
      }
    }, 1000)
  },

  completeAd: () => {
    const state = get()
    set({
      credits: state.credits + 30,
      listeningTimeRemaining: state.listeningTimeRemaining + 1800,
      showAdModal: false,
      showRewardModal: true,
      adCountdown: 20,
    })
  },

  closeRewardModal: () => set({ showRewardModal: false, isPlaying: true }),

  watchMoreAds: () => set({ showRewardModal: false, showAdModal: true }),
}))
