import { useState } from 'react'
import { ProductCard } from '../components'
import { products, productFilters } from '../data'

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All Products')

  const filteredProducts = activeFilter === 'All Products'
    ? products
    : products.filter(product => product.category === activeFilter)

  return (
    <div className="bg-background-light text-text-light pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="container-responsive pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-800 mb-3 md:mb-4">
            Our Products
          </h1>
          <p className="text-secondary-600 max-w-2xl mx-auto text-sm md:text-base">
            Discover our comprehensive range of industrial filtration systems, pressure vessels, and custom fabrication solutions designed for reliability and performance.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="container-responsive mb-8 md:mb-10">
        <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex flex-nowrap md:justify-center border-b border-border-light space-x-2 md:space-x-4 pb-0">
            {productFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex-shrink-0 whitespace-nowrap px-3 md:px-4 py-2 text-xs md:text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeFilter === filter
                    ? 'text-primary-500 border-primary-500'
                    : 'text-secondary-500 border-transparent hover:text-primary-500'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-responsive">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  image={product.image}
                  title={product.name}
                  description={product.description}
                  learnMoreLink={`/products/${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-secondary-600">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Products

