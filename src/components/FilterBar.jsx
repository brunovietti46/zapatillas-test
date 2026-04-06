import React from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { brands, categories, sortOptions } from '../data/products.js'

export default function FilterBar({ filters, setFilters, totalResults }) {
  const { brand, category, priceMax, sort, search } = filters

  const activeCount = [
    brand !== 'Todas',
    category !== 'Todas',
    priceMax !== 300,
    sort !== 'default',
    search !== '',
  ].filter(Boolean).length

  const reset = () => setFilters({ brand: 'Todas', category: 'Todas', priceMax: 300, sort: 'default', search: '' })

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-gray-800">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filtros</span>
          {activeCount > 0 && (
            <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full font-bold">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button onClick={reset} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
            <X className="w-3 h-3" /> Limpiar
          </button>
        )}
      </div>

      <p className="text-xs text-gray-400">{totalResults} productos encontrados</p>

      {/* Search */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Buscar</label>
        <input
          type="text"
          value={search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          placeholder="Nombre del modelo..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Brand */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Marca</label>
        <div className="flex flex-wrap gap-2">
          {brands.map(b => (
            <button
              key={b}
              onClick={() => setFilters(f => ({ ...f, brand: b }))}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                brand === b
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Categoría</label>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilters(f => ({ ...f, category: c }))}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                category === c
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Precio máximo: <span className="text-black normal-case font-bold">${priceMax}</span>
        </label>
        <input
          type="range"
          min={50}
          max={300}
          step={10}
          value={priceMax}
          onChange={e => setFilters(f => ({ ...f, priceMax: Number(e.target.value) }))}
          className="w-full accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$50</span>
          <span>$300</span>
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Ordenar por</label>
        <select
          value={sort}
          onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
        >
          {sortOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
