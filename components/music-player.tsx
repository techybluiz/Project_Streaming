"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, List, Bluetooth, Share2, SkipBack, SkipForward, Pause, Play, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMusicPlayer } from "@/lib/use-music-player"
import Image from "next/image"

export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    togglePlay,
    setCurrentTime,
    nextSong,
    previousSong,
    setView,
    decrementListeningTime,
    listeningTimeRemaining,
  } = useMusicPlayer()
  const [isLiked, setIsLiked] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout>()
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentSong) return

    const loadAndPlay = async () => {
      try {
        // Pause current playback
        audio.pause()

        // Load new source
        audio.src = currentSong.audioUrl
        audio.load()

        // Wait for audio to be ready and play if needed
        if (isPlaying) {
          await audio.play()
        }
      } catch (error) {
        // Ignore AbortError when switching songs quickly
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("[v0] Audio playback error:", error)
        }
      }
    }

    loadAndPlay()
  }, [currentSong])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlayPause = async () => {
      try {
        if (isPlaying) {
          await audio.play()
        } else {
          audio.pause()
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("[v0] Play/pause error:", error)
        }
      }
    }

    handlePlayPause()
  }, [isPlaying])

  useEffect(() => {
    if (isPlaying && currentSong) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(currentTime + 1)
        decrementListeningTime()

        if (currentTime >= currentSong.duration) {
          nextSong()
        }
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, currentTime, currentSong, setCurrentTime, decrementListeningTime, nextSong])

  if (!currentSong) return null

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = (currentTime / currentSong.duration) * 100

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#2d1b69] via-[#3d2b7a] to-[#4a3589] text-white p-6">
      <audio ref={audioRef} />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setView("home")}>
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-lg font-medium">Músicas curtidas</h1>
        <div className="w-10" />
      </div>

      {/* Album Art */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <div
          className={`relative w-full max-w-sm aspect-square rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300 ${
            isPlaying ? "scale-105" : "scale-100"
          }`}
        >
          <Image
            src={currentSong.coverUrl || "/placeholder.svg"}
            alt={currentSong.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Song Info */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-3">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 mt-1">
            <List className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold mb-1">{currentSong.title}</h2>
            <p className="text-lg text-white/70">{currentSong.artist}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
          onClick={() => setIsLiked(!isLiked)}
        >
          <Heart className={`h-6 w-6 transition-all ${isLiked ? "fill-white" : ""}`} />
        </Button>
      </div>

      {/* Controls */}
      <div className="space-y-6 mb-8">
        <div className="flex items-center justify-center gap-8">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-14 w-14" onClick={previousSong}>
            <SkipBack className="h-8 w-8" fill="white" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 h-20 w-20 transition-transform active:scale-95"
            onClick={togglePlay}
          >
            {isPlaying ? <Pause className="h-12 w-12" fill="white" /> : <Play className="h-12 w-12" fill="white" />}
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-14 w-14" onClick={nextSong}>
            <SkipForward className="h-8 w-8" fill="white" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(currentSong.duration)}</span>
          </div>
          <div className="relative w-full h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-white rounded-full transition-all duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="text-center text-sm text-white/70">Tempo restante: {formatTime(listeningTimeRemaining)}</div>
      </div>

      {/* Bottom Icons */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Bluetooth className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Share2 className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
