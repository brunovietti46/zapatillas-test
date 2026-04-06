import React, { useState } from 'react'
import { X, Star, ShoppingCart, Check } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState(null)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState(false)

  if (!product) return null

  const handleAdd = () => {
    if (!selectedSize) {
      setError(true)
      setTimeout(() => setError(false), 1500)
      return
    }
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col sm:flex-row max-h-[90vh]">
        {/* Image */}
        <div className="sm:w-1/2 bg-gray-50 flex-shrink-0">
          <img src={product.image} alt={product.name} className="w-full h-64 sm:h-full object-cover" />
        </div>

        {/* Content */}
        <div className="sm:w-1/2 p-6 overflow-y-auto flex flex-col">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4 text-gray-600" />
          </button>

          <div className="mb-4">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{product.brand}</span>
            <h2 className="text-2xl font-black text-gray-900 mt-1">{product.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{product.color} · {product.category}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reseñas)</span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-5">{product.description}</p>

          <div className="text-3xl font-black text-gray-900 mb-5">${product.price}</div>

          {/* Sizes */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-700">Talla (EU)</p>
              {error && <p className="text-xs text-red-500 font-medium">Selecciona una talla</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-11 h-11 text-sm rounded-xl border font-semibold transition-all ${
                    selectedSize === s
                      ? 'bg-black text-white border-black scale-105'
                      : error
                      ? 'bg-white text-gray-600 border-red-200 hover:border-gray-400'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`mt-auto flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all ${
              added
                ? 'bg-emerald-500 text-white'
                : error
                ? 'bg-red-500 text-white'
                : 'bg-black text-white hover:bg-gray-800 active:scale-95'
            }`}
          >
            {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            {added ? '¡Añadido al carrito!' : error ? 'Elige una talla primero' : 'Añadir al carrito'}
          </button>
        </div>
      </div>
    </div>
  )
}
