"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { useMusicPlayer } from "@/lib/use-music-player"
import { Button } from "@/components/ui/button"
import { Play, Pause } from "lucide-react"

export function AdModal() {
  const { showAdModal, adCountdown, closeAdModal, startAdCountdown, completeAd } = useMusicPlayer()
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (showAdModal) {
      startAdCountdown()
      setIsVideoPlaying(false)
    }
  }, [showAdModal, startAdCountdown])

  const toggleVideo = () => {
    if (videoElement) {
      if (isVideoPlaying) {
        videoElement.pause()
      } else {
        videoElement.play()
      }
      setIsVideoPlaying(!isVideoPlaying)
    }
  }

  return (
    <Dialog open={showAdModal} onOpenChange={closeAdModal}>
      <DialogContent className="max-w-md bg-white text-gray-900 p-0 overflow-hidden border-none shadow-2xl">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-2 text-center">
          <p className="text-sm text-gray-600">
            {adCountdown > 0 ? `${adCountdown} segundos para a recompensa` : "0 segundos para a recompensa"}
          </p>
        </div>

        <div className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-black text-gray-900 underline decoration-4 decoration-gray-900">
              Cashback Time
            </h2>
            <p className="text-base text-gray-700">Assista o anúncio a seguir e receba 30 moedas</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-xl text-gray-800">Conheça a nova</p>
            <h3 className="text-4xl font-black text-gray-900">Pepsi Black</h3>
          </div>

          <div className="relative bg-black rounded-lg overflow-hidden shadow-xl">
            <video
              ref={setVideoElement}
              className="w-full h-auto"
              poster="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Anuncio-apAywk0LcJzfHcyXSSkxssl6CtEw7L.png"
              loop
              playsInline
            >
              <source
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                type="video/mp4"
              />
            </video>

            {/* Play/Pause Button Overlay */}
            <button
              onClick={toggleVideo}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
            >
              <div className="bg-white rounded-full p-4 shadow-2xl group-hover:scale-110 transition-transform">
                {isVideoPlaying ? (
                  <Pause className="h-8 w-8 text-gray-900" fill="currentColor" />
                ) : (
                  <Play className="h-8 w-8 text-gray-900 ml-1" fill="currentColor" />
                )}
              </div>
            </button>
          </div>

          <div className="bg-gray-100 rounded-lg p-4 text-center">
            <p className="text-base font-bold text-gray-900">30 moedas = 30 minutos sem anúncios</p>
          </div>

          {adCountdown === 0 && (
            <Button
              onClick={completeAd}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-6 text-lg rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Continuar
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
