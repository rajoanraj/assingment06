import { Suspense, useState, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/stats'
import Models from './Models'
import Cart from './components/Cart'
import Steps from './components/Steps'
import Pricing from './components/Pricing'
import Footer from './components/Footer'


const getModels = async () => {
    const res = await fetch('./models.json')
    return res.json()
}

const modelPromise = getModels()

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  // Add product to cart
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
  }

  const cartCount = cart.length

  return (
    <div className='min-h-screen bg-white'>
      <Header cartCount={cartCount} showCart={showCart} setShowCart={setShowCart} />
      
      {!showCart ? (
        <>
          <Hero />
          <Stats />
          
          {/* Toggle Buttons */}
          <div className='flex justify-center gap-4 py-8'>
            <button
              onClick={() => setShowCart(false)}
              className='px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition'
            >
              Products
            </button>
            <button
              onClick={() => setShowCart(true)}
              className='px-8 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition'
            >
              Cart ({cartCount})
            </button>
          </div>

          <Suspense fallback={<div className='text-center py-8'>Loading products...</div>}>
            <Models modelPromise={modelPromise} onAddToCart={addToCart} />
          </Suspense>

          <Steps />
          <Pricing />
        </>
      ) : (
        <Cart cart={cart} onRemove={removeFromCart} onClearCart={clearCart} />
      )}
      
      <Footer />
      <ToastContainer position='bottom-right' autoClose={3000} />
    </div>
  )
}

export default App
