export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter',
      price: 29,
      period: 'month',
      description: 'Perfect for freelancers and beginners',
      features: [
        '5 Premium tools',
        '10 GB storage',
        'Email support',
        'Basic analytics',
        'Community access'
      ],
      highlighted: false
    },
    {
      name: 'Professional',
      price: 79,
      period: 'month',
      description: 'Best for growing teams',
      features: [
        'All Starter features',
        '25 Premium tools',
        '100 GB storage',
        'Priority support',
        'Advanced analytics',
        'API access',
        'Team collaboration'
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 199,
      period: 'month',
      description: 'For large organizations',
      features: [
        'All Professional features',
        'Unlimited tools',
        'Unlimited storage',
        '24/7 dedicated support',
        'Custom integrations',
        'SSO & security',
        'SLA guarantee'
      ],
      highlighted: false
    }
  ]

  return (
    <section className='py-20 bg-white'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl lg:text-5xl font-bold text-gray-900 mb-4'>
            Flexible Pricing Plans
          </h2>
          <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
            Choose the perfect plan for your needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg overflow-hidden transition transform hover:scale-105 ${
                plan.highlighted
                  ? 'ring-2 ring-indigo-600 shadow-2xl'
                  : 'border border-gray-200 shadow-lg'
              }`}
            >
              {/* Header */}
              {plan.highlighted && (
                <div className='bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-3'>
                  <p className='text-sm font-bold uppercase tracking-wider'>
                    Most Popular
                  </p>
                </div>
              )}

              <div className={`p-8 ${plan.highlighted ? 'bg-gray-50' : 'bg-white'}`}>
                {/* Plan Name */}
                <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                  {plan.name}
                </h3>
                <p className='text-gray-600 text-sm mb-6'>
                  {plan.description}
                </p>

                {/* Price */}
                <div className='mb-8'>
                  <span className='text-5xl font-bold text-gray-900'>
                    ${plan.price}
                  </span>
                  <span className='text-gray-600 ml-2'>/{plan.period}</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition mb-8 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg'
                      : 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  Get Started
                </button>

                {/* Features List */}
                <div className='space-y-4'>
                  <p className='text-sm font-semibold text-gray-900 uppercase tracking-wider'>
                    What's included:
                  </p>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className='flex items-start gap-3'>
                      <span className='text-green-500 font-bold text-lg flex-shrink-0 mt-0.5'>
                        ✓
                      </span>
                      <p className='text-gray-700'>{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Notice */}
        <div className='text-center mt-12'>
          <p className='text-gray-600'>
            Have questions?{' '}
            <a href='#faq' className='text-indigo-600 font-semibold hover:underline'>
              Check our FAQ
            </a>{' '}
            or{' '}
            <a href='#contact' className='text-indigo-600 font-semibold hover:underline'>
              contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
