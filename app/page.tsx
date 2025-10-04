"use client"

import { HomeScreen } from "@/components/home-screen"
import { MusicPlayer } from "@/components/music-player"
import { AdModal } from "@/components/ad-modal"
import { RewardModal } from "@/components/reward-modal"
import { useMusicPlayer } from "@/lib/use-music-player"

export default function Home() {
  const { currentView } = useMusicPlayer()

  return (
    <>
      {currentView === "home" ? <HomeScreen /> : <MusicPlayer />}
      <AdModal />
      <RewardModal />
    </>
  )
}
