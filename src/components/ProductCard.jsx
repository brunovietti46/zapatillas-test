import React, { useState } from 'react'
import { Star, ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

const badgeColors = {
  Bestseller: 'bg-amber-100 text-amber-700',
  Nuevo: 'bg-emerald-100 text-emerald-700',
  Clásico: 'bg-sky-100 text-sky-700',
  Oferta: 'bg-red-100 text-red-600',
  Exclusivo: 'bg-purple-100 text-purple-700',
}

export default function ProductCard({ product, onOpen }) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState(null)
  const [added, setAdded] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    const size = selectedSize || product.sizes[Math.floor(product.sizes.length / 2)]
    addToCart(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col"
      onClick={() => onOpen(product)}
    >
      {/* Image */}
      <div className="relative bg-gray-50 overflow-hidden h-52">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full ${badgeColors[product.badge] || 'bg-gray-100 text-gray-600'}`}>
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onOpen(product) }}
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
        >
          <Eye className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <div>
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{product.brand}</p>
            <h3 className="font-bold text-gray-900 text-sm leading-tight">{product.name}</h3>
          </div>
          <span className="text-base font-black text-gray-900 ml-2">${product.price}</span>
        </div>

        <p className="text-xs text-gray-400 mb-2">{product.color} · {product.category}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        {/* Size picker */}
        <div className="flex flex-wrap gap-1 mb-3" onClick={e => e.stopPropagation()}>
          {product.sizes.slice(0, 5).map(s => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`w-8 h-8 text-xs rounded-lg border font-medium transition-all ${
                selectedSize === s
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {s}
            </button>
          ))}
          {product.sizes.length > 5 && (
            <span className="w-8 h-8 text-xs flex items-center justify-center text-gray-400">+{product.sizes.length - 5}</span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          className={`mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            added
              ? 'bg-emerald-500 text-white'
              : 'bg-black text-white hover:bg-gray-800 active:scale-95'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? '¡Añadido!' : 'Añadir al carrito'}
        </button>
      </div>
    </div>
  )
}
