import { use, useState } from 'react'
import { toast } from 'react-toastify'

const Models = ({ modelPromise, onAddToCart }) => {
  const models = use(modelPromise)
  const [buyingId, setBuyingId] = useState(null)

  const handleAddToCart = (model) => {
    onAddToCart(model)
    setBuyingId(model.id)
    toast.success(`✨ ${model.name} added to cart!`, {
      position: 'bottom-right',
      autoClose: 2000,
    })
    setTimeout(() => setBuyingId(null), 2000)
  }

  return (
    <div className='container mx-auto px-4 py-16'>
      <div className='text-center mb-12'>
        <h1 className='font-bold text-4xl lg:text-5xl text-gray-900 mb-4'>
          Premium Digital Tools
        </h1>
        <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
          Choose from our curated collection of premium digital products designed
          to boost your productivity and creativity.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8'>
        {models.map((model) => (
          <div
            key={model.id}
            className='shadow-lg rounded-2xl border border-gray-100 p-8 bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1'
          >
            {/* Icon and Tag */}
            <div className='flex items-start justify-between mb-4'>
              <div className='text-4xl'>
                {typeof model.icon === 'string' && model.icon.length < 5
                  ? model.icon
                  : '🔧'}
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                model.tagType === 'popular'
                  ? 'bg-blue-100 text-blue-800'
                  : model.tagType === 'new'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-purple-100 text-purple-800'
              }`}>
                {model.tag}
              </span>
            </div>

            {/* Product Info */}
            <h3 className='text-2xl font-bold text-gray-800 mb-2'>
              {model.name}
            </h3>
            <p className='text-gray-500 text-sm leading-relaxed mb-6'>
              {model.description}
            </p>

            {/* Price */}
            <div className='mb-6'>
              <span className='text-4xl font-extrabold text-gray-900'>
                ${model.price.toFixed(2)}
              </span>
              <span className='text-gray-400 text-sm font-medium ml-2'>
                /{model.period}
              </span>
            </div>

            {/* Features */}
            <div className='space-y-3 mb-8'>
              {model.features.map((feature, index) => (
                <div key={index} className='flex items-start gap-3'>
                  <span className='text-green-500 font-bold text-lg mt-0.5 flex-shrink-0'>
                    ✓
                  </span>
                  <p className='text-sm text-gray-700'>{feature}</p>
                </div>
              ))}
            </div>

            {/* Buy Now Button */}
            <button
              onClick={() => handleAddToCart(model)}
              className={`w-full py-3 rounded-xl font-semibold transition duration-200 ${
                buyingId === model.id
                  ? 'bg-green-500 text-white'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg'
              }`}
            >
              {buyingId === model.id ? '✓ Added to Cart' : 'Buy Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Models