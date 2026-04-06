import React, { useState } from 'react'
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total, isCartOpen, setIsCartOpen } = useCart()
  const [ordered, setOrdered] = useState(false)

  const handleOrder = () => {
    setOrdered(true)
    clearCart()
    setTimeout(() => {
      setOrdered(false)
      setIsCartOpen(false)
    }, 3000)
  }

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h2 className="font-bold text-lg text-gray-900">Tu Carrito</h2>
            {cartItems.length > 0 && (
              <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full font-bold">
                {cartItems.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Success state */}
        {ordered ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <CheckCircle className="w-16 h-16 text-emerald-500" />
            <h3 className="text-xl font-bold text-gray-900">¡Pedido realizado!</h3>
            <p className="text-gray-500 text-sm">Gracias por tu compra. Recibirás una confirmación pronto.</p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-200" />
            <h3 className="text-lg font-semibold text-gray-400">Tu carrito está vacío</h3>
            <p className="text-sm text-gray-400">Añade algunas zapatillas para empezar</p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="bg-black text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Ver productos
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cartItems.map(item => (
                <div key={item.key} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-indigo-600">{item.brand}</p>
                    <p className="font-semibold text-gray-900 text-sm truncate">{item.name}</p>
                    <p className="text-xs text-gray-400">Talla: {item.size}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-3 h-3 text-gray-600" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="w-3 h-3 text-gray-600" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 p-5 space-y-4">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Envío</span>
                <span className="text-emerald-600 font-medium">Gratis</span>
              </div>
              <div className="flex justify-between font-black text-lg text-gray-900 border-t pt-3">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleOrder}
                className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-indigo-700 active:scale-95 transition-all"
              >
                Finalizar pedido
              </button>
              <button
                onClick={() => { clearCart(); }}
                className="w-full text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
