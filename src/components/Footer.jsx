export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Product': ['Features', 'Pricing', 'Security', 'Roadmap'],
    'Company': ['About Us', 'Blog', 'Careers', 'Press'],
    'Support': ['Help Center', 'Contact Us', 'Documentation', 'Community'],
    'Legal': ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR']
  }

  return (
    <footer className='bg-gray-900 text-gray-300 py-16'>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-5 gap-8 mb-12'>
          {/* Brand */}
          <div className='col-span-1'>
            <h3 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-4'>
              DigiTools
            </h3>
            <p className='text-gray-400 text-sm leading-relaxed'>
              Premium digital tools and resources for professionals. Boost your productivity today.
            </p>
            {/* Social Links */}
            <div className='flex gap-4 mt-6'>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition text-xl'>
                f
              </a>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition text-xl'>
                𝕏
              </a>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition text-xl'>
                in
              </a>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition text-xl'>
                ◯
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={index}>
              <h4 className='text-white font-semibold mb-4 text-sm uppercase tracking-wider'>
                {category}
              </h4>
              <ul className='space-y-3'>
                {links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href='#'
                      className='text-gray-400 hover:text-indigo-400 transition text-sm'
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className='border-t border-gray-800 my-8'></div>

        {/* Bottom */}
        <div className='flex flex-col lg:flex-row justify-between items-center gap-4'>
          <p className='text-gray-500 text-sm'>
            &copy; {currentYear} DigiTools. All rights reserved.
          </p>

          {/* Newsletter Subscribe */}
          <div className='flex gap-2 w-full lg:w-auto'>
            <input
              type='email'
              placeholder='Enter your email'
              className='flex-1 lg:flex-none px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500'
            />
            <button className='px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition'>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
