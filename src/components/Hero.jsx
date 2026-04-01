import React from 'react'

export default function Hero() {
  return (
      <section className='heroSection flex flex-col lg:flex-row items-center justify-between py-20 lg:px-20 max-w-7xl mx-auto gap-10'>

        <div className='flex-1 space-y-6 text-left'>
          <p>New: AI-Powered Tools Available</p>
          <h1 className='text-5xl lg:text-7xl font-bold text-slate-900 leading-light'>Supercharge Your <br/> Digital Workflow</h1>
          <p>Access premium AI tools, design assets, templates, and productivity <br/>
            software—all in one place. Start creating faster today.<br/>
            Explore Products</p>
       <div className="flex gap-2">
         <button className="p-15px py-16 bg-indigo-600 text-white rounded-xl font-bold">Explore Products</button>
         <button className="p-15px py-16 border border-slate-200 rounded-xl font-bold">Watch Demo</button>
       </div>

        </div>
        <div className='heroRight'>
        <img className='w-full h-auto rounded-3xl' src="./src/assets/images/banner.png" alt="Banner" />

        </div>
      </section>
  )
}
