import React, { useState, useMemo, useRef } from 'react'
import { CartProvider } from './context/CartContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FilterBar from './components/FilterBar.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { products } from './data/products.js'
import { LayoutGrid, List } from 'lucide-react'

function Store() {
  const [filters, setFilters] = useState({
    brand: 'Todas',
    category: 'Todas',
    priceMax: 300,
    sort: 'default',
    search: '',
  })
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [gridCols, setGridCols] = useState(3)
  const shopRef = useRef(null)

  const filtered = useMemo(() => {
    let result = products.filter(p => {
      const matchBrand = filters.brand === 'Todas' || p.brand === filters.brand
      const matchCat = filters.category === 'Todas' || p.category === filters.category
      const matchPrice = p.price <= filters.priceMax
      const matchSearch = filters.search === '' || p.name.toLowerCase().includes(filters.search.toLowerCase()) || p.brand.toLowerCase().includes(filters.search.toLowerCase())
      return matchBrand && matchCat && matchPrice && matchSearch
    })

    if (filters.sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    else if (filters.sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    else if (filters.sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    else if (filters.sort === 'reviews') result = [...result].sort((a, b) => b.reviews - a.reviews)

    return result
  }, [filters])

  const scrollToShop = () => {
    shopRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Hero onShop={scrollToShop} />

        <div ref={shopRef} className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <FilterBar filters={filters} setFilters={setFilters} totalResults={filtered.length} />
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Grid controls */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Mostrando <span className="font-semibold text-gray-800">{filtered.length}</span> de {products.length} productos
              </p>
              <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-1">
                <button
                  onClick={() => setGridCols(2)}
                  className={`p-1.5 rounded-md transition-colors ${gridCols === 2 ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridCols(3)}
                  className={`p-1.5 rounded-md transition-colors ${gridCols === 3 ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-4xl mb-4">👟</p>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">Sin resultados</h3>
                <p className="text-gray-400 text-sm">Prueba ajustando los filtros para ver más productos.</p>
              </div>
            ) : (
              <div className={`grid gap-4 ${gridCols === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'}`}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  )
}
