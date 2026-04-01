export default function Steps() {
  const steps = [
    {
      number: '01',
      title: 'Browse Products',
      description: 'Explore our comprehensive library of premium digital tools and resources designed for professionals.',
      icon: '🔍'
    },
    {
      number: '02',
      title: 'Add to Cart',
      description: 'Select the products you need and add them to your shopping cart with just one click.',
      icon: '🛒'
    },
    {
      number: '03',
      title: 'Checkout',
      description: 'Proceed to checkout and complete your purchase securely with our payment partners.',
      icon: '💳'
    },
    {
      number: '04',
      title: 'Start Using',
      description: 'Gain instant access to your purchased tools and start boosting your productivity today.',
      icon: '🚀'
    }
  ]

  return (
    <section className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl lg:text-5xl font-bold text-gray-900 mb-4'>
            How It Works
          </h2>
          <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
            Get started with DigiTools in just 4 simple steps
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {steps.map((step, index) => (
            <div key={index} className='relative'>
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className='hidden lg:block absolute top-20 -right-4 w-8 h-0.5 bg-indigo-600'></div>
              )}

              {/* Step Card */}
              <div className='bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition text-center'>
                {/* Step Number Circle */}
                <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-2xl font-bold mb-6 mx-auto'>
                  {step.number}
                </div>

                {/* Icon */}
                <div className='text-5xl mb-4'>{step.icon}</div>

                {/* Content */}
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  {step.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
