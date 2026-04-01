import { toast } from 'react-toastify'

export default function Cart({ cart, onRemove, onClearCart }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  const handleRemove = (productId, productName) => {
    onRemove(productId)
    toast.info(`🗑️ ${productName} removed from cart`, {
      position: 'bottom-right',
      autoClose: 2000,
    })
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning('Your cart is empty!', {
        position: 'bottom-right',
        autoClose: 2000,
      })
      return
    }
    toast.success(`✅ Proceeding to checkout with ${cart.length} item(s)!`, {
      position: 'bottom-right',
      autoClose: 2000,
    })
    setTimeout(() => {
      onClearCart()
      toast.success('🎉 Order completed! Thank you for your purchase!', {
        position: 'bottom-right',
        autoClose: 3000,
      })
    }, 1500)
  }

  return (
    <div className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-bold text-gray-900 mb-8'>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className='text-center py-16'>
          <div className='text-6xl mb-4'>🛒</div>
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>Your cart is empty</h2>
          <p className='text-gray-600 mb-8'>Add some products to get started!</p>
        </div>
      ) : (
        <div className='space-y-6'>
          {/* Cart Items */}
          {cart.map((item) => (
            <div
              key={item.id}
              className='bg-white rounded-lg border border-gray-200 p-6 flex items-center justify-between hover:shadow-md transition'
            >
              <div className='flex items-center gap-6 flex-1'>
                {/* Icon */}
                <div className='text-4xl'>
                  {typeof item.icon === 'string' && item.icon.length < 5
                    ? item.icon
                    : '🔧'}
                </div>

                {/* Product Info */}
                <div className='flex-1'>
                  <h3 className='text-xl font-bold text-gray-900'>
                    {item.name}
                  </h3>
                  <p className='text-gray-600 text-sm mt-1'>
                    {item.description}
                  </p>
                </div>

                {/* Price */}
                <div className='text-right'>
                  <p className='text-2xl font-bold text-gray-900'>
                    ${item.price.toFixed(2)}
                  </p>
                  <p className='text-gray-600 text-sm'>
                    {item.period}
                  </p>
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => handleRemove(item.id, item.name)}
                className='ml-6 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition'
              >
                Remove
              </button>
            </div>
          ))}

          {/* Cart Summary */}
          <div className='bg-gray-50 rounded-lg border border-gray-200 p-8 mt-8'>
            <div className='flex justify-between items-center mb-6'>
              <span className='text-lg font-semibold text-gray-700'>
                Total Items: {cart.length}
              </span>
              <span className='text-lg font-semibold text-gray-700'>
                Subtotal: <span className='text-2xl text-indigo-600 font-bold'>${totalPrice.toFixed(2)}</span>
              </span>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className='w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-lg transition'
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
