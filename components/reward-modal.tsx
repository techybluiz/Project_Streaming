"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { useMusicPlayer } from "@/lib/use-music-player"
import { Button } from "@/components/ui/button"
import { Coins, Sparkles, Gift } from "lucide-react"

export function RewardModal() {
  const { showRewardModal, credits, closeRewardModal, watchMoreAds } = useMusicPlayer()

  return (
    <Dialog open={showRewardModal} onOpenChange={closeRewardModal}>
      <DialogContent className="max-w-md bg-gradient-to-br from-white to-green-50 text-gray-900 p-0 overflow-hidden border-none shadow-2xl">
        <div className="relative">
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-2 text-center">
            <p className="text-sm text-gray-600">0 segundos para a recompensa</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-2xl shadow-lg animate-bounce">
                  <Gift className="h-10 w-10 text-white" />
                </div>
              </div>
              <h2 className="text-4xl font-black text-gray-900 underline decoration-4 decoration-gray-900">
                Anúncio finalizado!
              </h2>
              <p className="text-lg text-gray-700 font-bold">Agora é só curtir o som sem interrupções</p>
            </div>

            <div className="flex justify-center py-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-2xl opacity-30 animate-pulse" />
                <svg
                  viewBox="0 0 200 150"
                  className="w-56 h-42 relative"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="stepGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#e5e7eb" />
                      <stop offset="100%" stopColor="#d1d5db" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="20"
                    y="120"
                    width="30"
                    height="20"
                    fill="url(#stepGradient)"
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                  <rect
                    x="60"
                    y="100"
                    width="30"
                    height="40"
                    fill="url(#stepGradient)"
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                  <rect
                    x="100"
                    y="80"
                    width="30"
                    height="60"
                    fill="url(#stepGradient)"
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                  <rect
                    x="140"
                    y="60"
                    width="30"
                    height="80"
                    fill="url(#stepGradient)"
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />

                  <circle cx="160" cy="45" r="8" fill="#7c3aed" />
                  <line x1="160" y1="53" x2="160" y2="75" stroke="#7c3aed" strokeWidth="3" />
                  <line x1="160" y1="60" x2="145" y2="70" stroke="#7c3aed" strokeWidth="3" />
                  <line x1="160" y1="60" x2="175" y2="55" stroke="#7c3aed" strokeWidth="3" />
                  <line x1="160" y1="75" x2="150" y2="90" stroke="#7c3aed" strokeWidth="3" />
                  <line x1="160" y1="75" x2="170" y2="90" stroke="#7c3aed" strokeWidth="3" />

                  <path d="M180 30 L185 20 L190 30 L185 35 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
                  <circle cx="185" cy="22" r="3" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
                  <rect x="183" y="35" width="4" height="3" fill="#f59e0b" />

                  <circle cx="170" cy="25" r="2.5" fill="#ef4444" />
                  <circle cx="195" cy="35" r="2.5" fill="#3b82f6" />
                  <circle cx="175" cy="15" r="2" fill="#10b981" />
                  <rect x="165" y="35" width="4" height="4" fill="#f59e0b" transform="rotate(45 167 37)" />
                  <rect x="190" y="25" width="4" height="4" fill="#8b5cf6" transform="rotate(45 192 27)" />
                </svg>
              </div>
            </div>

            <Button
              onClick={closeRewardModal}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 text-lg rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Receber recompensa
            </Button>

            <div className="bg-gray-100 rounded-lg p-4 shadow-lg">
              <div className="flex items-center justify-center gap-2 text-gray-900">
                <Coins className="h-6 w-6 text-purple-600" />
                <span className="font-bold text-lg">Saldo atual: {credits} moedas</span>
              </div>
            </div>

            <div className="text-center space-y-3">
              <p className="text-base font-bold text-gray-800">Quer estender o som?</p>
              <Button
                onClick={watchMoreAds}
                variant="outline"
                className="text-sm text-purple-700 hover:text-purple-900 border-2 border-purple-400 hover:border-purple-600 font-bold px-6 py-2 rounded-full transition-all hover:scale-105 bg-transparent"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Assista mais um e siga curtindo.
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
