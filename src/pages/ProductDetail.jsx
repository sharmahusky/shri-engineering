import { useParams, Link } from 'react-router-dom'
import { products } from '../data'

const ProductDetail = () => {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="bg-background-light text-text-light pt-24 md:pt-32 min-h-screen">
        <div className="container-responsive text-center py-20">
          <h1 className="text-4xl font-bold text-secondary-800 mb-4">Product Not Found</h1>
          <p className="text-secondary-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white font-bold rounded-lg shadow-md hover:bg-primary-600 transition-all duration-300"
          >
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-background-light text-text-light pt-24 md:pt-32">
      {/* Breadcrumb */}
      <section className="container-responsive mb-8">
        <nav className="text-sm text-secondary-500">
          <Link to="/products" className="hover:text-primary-500 transition-colors">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-secondary-600">{product.name}</span>
        </nav>
      </section>

      {/* Product Overview */}
      <section className="container-responsive mb-12 md:mb-16 lg:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Product Image */}
          <div className="lg:col-span-3">
            <div className="bg-white p-4 rounded-lg shadow-card border border-border-light">
              <img
                alt={`${product.name} by Shri Engineering`}
                className="w-full h-auto object-contain rounded"
                src={product.detailImage || product.image}
                loading="lazy"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-2">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-secondary-800 mb-3 md:mb-4">
              {product.name}
            </h1>
            <p className="text-secondary-600 mb-6 md:mb-8 leading-relaxed text-base md:text-lg">
              {product.detailedDescription || product.description}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 md:px-8 py-2.5 md:py-3 bg-primary-500 text-white font-bold rounded-lg shadow-md hover:bg-primary-600 transition-all duration-300 text-sm md:text-base"
            >
              Request a Quote
              <span className="material-icons ml-2 text-base md:text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="container-responsive mb-12 md:mb-16 lg:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Technical Specifications */}
          {product.specifications && (
            <div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-secondary-800 mb-4 md:mb-6 border-l-4 border-primary-500 pl-3 md:pl-4">
                Technical Specifications
              </h2>
              <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                <table className="w-full text-left border-collapse min-w-full">
                  <tbody className="divide-y divide-border-light">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key} className="hover:bg-secondary-50 transition-colors">
                        <td className="py-3 md:py-4 pr-2 md:pr-4 font-medium text-secondary-800 text-sm md:text-base">
                          {key}
                        </td>
                        <td className="py-3 md:py-4 pl-2 md:pl-4 text-secondary-600 text-sm md:text-base">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Key Applications */}
          {product.applications && (
            <div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-secondary-800 mb-4 md:mb-6 border-l-4 border-primary-500 pl-3 md:pl-4">
                Key Applications
              </h2>
              <ul className="space-y-3 md:space-y-4">
                {product.applications.map((application, index) => (
                  <li key={index} className="flex items-start">
                    <span className="material-icons text-primary-500 mr-2 md:mr-3 mt-0.5 md:mt-1 text-lg md:text-xl">check_circle</span>
                    <span className="flex-1 text-secondary-600 leading-relaxed text-sm md:text-base">{application}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-surface-dark text-text-dark">
        <div className="container-responsive text-center max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            Interested in {product.name}?
          </h2>
          <p className="text-subtext-dark mb-6 md:mb-8 text-sm md:text-base">
            Contact our engineering team to discuss your specific requirements and get a customized quote.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-6 md:px-8 py-2.5 md:py-3 bg-primary-500 text-white font-bold rounded-lg shadow-md hover:bg-primary-600 transition-all duration-300 text-sm md:text-base"
          >
            Get in Touch
            <span className="material-icons ml-2 text-base md:text-lg">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ProductDetail

