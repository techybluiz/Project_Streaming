"use client"

import { Music2, Heart, Play, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMusicPlayer } from "@/lib/use-music-player"
import { songs } from "@/lib/music-data"
import Image from "next/image"

export function HomeScreen() {
  const { playSong, credits, listeningTimeRemaining } = useMusicPlayer()

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0b3d] via-[#2d1b69] to-[#4a3589] text-white">
      {/* Header with gradient overlay */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
        <div className="relative p-6 pb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-3 rounded-2xl shadow-lg">
                <Music2 className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  Minha Música
                </h1>
                <p className="text-sm text-purple-200">Sua biblioteca pessoal</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20 backdrop-blur-sm border border-yellow-400/30 px-4 py-3 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span className="text-xs text-yellow-200 font-medium">Seus Créditos</span>
              </div>
              <p className="text-2xl font-bold text-yellow-100">{credits} moedas</p>
            </div>
            <div className="bg-gradient-to-br from-green-400/20 to-emerald-500/20 backdrop-blur-sm border border-green-400/30 px-4 py-3 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4 text-green-300" />
                <span className="text-xs text-green-200 font-medium">Tempo Livre</span>
              </div>
              <p className="text-2xl font-bold text-green-100">{formatTime(listeningTimeRemaining)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <div className="flex items-center gap-3 mb-5 mt-2">
          <div className="bg-gradient-to-br from-pink-500 to-red-500 p-2 rounded-xl">
            <Heart className="h-5 w-5 fill-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Músicas curtidas</h2>
            <p className="text-xs text-purple-200">{songs.length} músicas disponíveis</p>
          </div>
        </div>

        <div className="space-y-3">
          {songs.map((song, index) => (
            <Button
              key={song.id}
              onClick={() => playSong(song)}
              className="group w-full bg-white/5 hover:bg-white/15 backdrop-blur-sm border border-white/10 hover:border-white/20 text-white p-4 h-auto justify-start gap-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 shadow-lg">
                <Image src={song.coverUrl || "/placeholder.svg"} alt={song.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="h-6 w-6 fill-white" />
                </div>
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-lg group-hover:text-purple-200 transition-colors">{song.title}</p>
                <p className="text-sm text-purple-200/70">{song.artist}</p>
              </div>
              <div className="text-xs text-purple-300/50 font-medium">{song.duration}</div>
            </Button>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-6 text-center shadow-xl">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h3 className="font-bold text-lg mb-2">Ganhe mais tempo de música!</h3>
          <p className="text-sm text-purple-100 mb-1">Assista anúncios e continue curtindo</p>
          <p className="text-xs text-purple-200/70 font-medium">2 moedas = 2 minutos sem interrupções</p>
        </div>
      </div>
    </div>
  )
}
