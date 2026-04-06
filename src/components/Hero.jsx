import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function Hero({ onShop }) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900 rounded-3xl overflow-hidden mb-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-indigo-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-60 h-60 bg-purple-400 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-8 py-10 gap-6">
        <div>
          <span className="inline-block bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-500/30">
            Nueva colección 2025
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3">
            Zapatillas que<br />
            <span className="text-indigo-400">definen tu estilo</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xs">
            Descubre las últimas tendencias en calzado deportivo y casual. Más de 100 modelos disponibles.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onShop}
            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors"
          >
            Ver colección <ArrowRight className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 text-white">
            <div className="text-center">
              <p className="text-xl font-black">100+</p>
              <p className="text-xs text-gray-400">Modelos</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-xl font-black">5★</p>
              <p className="text-xs text-gray-400">Valoración</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-xl font-black">Gratis</p>
              <p className="text-xs text-gray-400">Envío</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
