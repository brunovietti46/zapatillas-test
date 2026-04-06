import React from 'react'
import { ShoppingCart, Zap } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count, setIsCartOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-xl font-black tracking-tight text-gray-900">
            Sneaker<span className="text-indigo-600">Hub</span>
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-black transition-colors">Inicio</a>
          <a href="#" className="hover:text-black transition-colors">Hombres</a>
          <a href="#" className="hover:text-black transition-colors">Mujeres</a>
          <a href="#" className="hover:text-black transition-colors">Novedades</a>
          <a href="#" className="hover:text-black transition-colors">Ofertas</a>
        </nav>

        {/* Cart button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">Carrito</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
