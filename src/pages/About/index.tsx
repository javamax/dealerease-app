export const About = () => {
  return (
    <div className='container mx-auto flex max-w-7xl grow flex-col px-4 py-12 text-white'>
      <section className='mb-16 space-y-4'>
        <div className='mb-2 inline-flex items-center gap-3'>
          <div className='h-0.5 w-12 bg-white' />
          <span className='font-medium tracking-wider text-white'>Dealer Ease AI</span>
        </div>
        <h1 className='text-5xl leading-[1.15] font-bold tracking-tight text-white uppercase'>About us</h1>
        <blockquote className='border-l-2 border-white pl-8 text-xl font-light text-white/70 italic'>
          "Our mission is to empower auto dealerships with intelligent automation that simplifies operations, maximizes
          profits, and enhances customer experiences — all without increasing overhead."
        </blockquote>
        <p className='text-lg leading-relaxed'>
          At DealerEase, we strive to revolutionize dealership operations through AI-powered automation. We help dealers
          save time, reduce costs, and close more deals by streamlining everyday tasks — from lead management to listing
          creation. Our goal is to deliver modern tools that make running a dealership more efficient, more profitable,
          and less stressful.
        </p>
      </section>

      <section className='mb-16 flex gap-4'>
        {/* Left Column - Text Content */}
        <div className='lg:w-1/2'>
          <h2 className='mb-8 bg-gradient-to-r bg-clip-text text-3xl font-bold md:text-4xl'>Who We Are</h2>

          <div className='space-y-6'>
            <p className='text-lg leading-relaxed text-gray-300'>
              <span className='font-semibold text-white'>As car dealers ourselves</span>, we know the grind — chasing
              leads, writing listings, editing photos, answering late-night calls, and losing deals because we didn't
              respond fast enough.
            </p>

            <div className='rounded-r-lg border-l-4 border-white bg-white/10 p-4'>
              <p className='text-gray-300 italic'>
                "Most tools out there are either overpriced, generic, or not built with used car dealerships in mind."
              </p>
            </div>

            <p className='text-lg leading-relaxed text-gray-300'>
              So we built <span className='font-semibold text-blue-400'>DealerEase</span> to solve the problems we
              experienced firsthand. Now, we're helping other dealers save time, boost profit, and modernize their
              operations using AI — without needing a tech team.
            </p>
          </div>
        </div>
        {/* Right Column - Image */}
        <div className='lg:w-1/2'>
          <div className='group relative h-[400px] overflow-hidden rounded-xl shadow-2xl'>
            <img
              src='https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
              alt='Car dealership team'
              className='w-full transform object-cover transition duration-700 group-hover:scale-105'
              style={{
                height: '120%',
                objectPosition: 'center 30%',
                marginTop: '-10%',
              }}
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent'> </div>
            <div className='absolute right-0 bottom-0 left-0 p-6 text-white'>
              <p className='text-sm font-medium'>Our team at work - solving real dealership challenges</p>
            </div>
          </div>
        </div>
      </section>

      <section className='mb-16'>
        <h2 className='mb-6 text-3xl font-semibold'>Why Choose DealerEase?</h2>
        <p className='mb-6 text-lg leading-relaxed'>
          DealerEase was created with one goal in mind: to eliminate the repetitive and time-consuming tasks that slow
          dealerships down. From writing for-sale descriptions and editing photos to answering calls and catching
          fraudulent documents, our AI tools are trained specifically for automotive use. We work closely with small,
          midsize, and multi-location dealers to build intelligent automations that feel like part of the team — not
          just another tool. With DealerEase, you can scale your business without scaling your payroll or stress.
        </p>
      </section>

      <section className='mb-16'>
        <h2 className='mb-12 text-center text-3xl font-semibold'>What Makes DealerEase Different?</h2>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {/* Item 1 */}
          <div className='group relative rounded-xl border border-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500'>
            <div className='absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                />
              </svg>
            </div>
            <h3 className='mb-3 text-xl font-semibold'>Built for Dealerships</h3>
            <p className='text-gray-300'>Not generic software, but specialized solutions for automotive businesses</p>
          </div>

          {/* Item 2 */}
          <div className='group relative rounded-xl border border-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-500'>
            <div className='absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
            </div>
            <h3 className='mb-3 text-xl font-semibold'>Simple Pricing</h3>
            <p className='text-gray-300'>Flexible plans without bloated features you don't need</p>
          </div>

          {/* Item 3 */}
          <div className='group relative rounded-xl border border-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500'>
            <div className='absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z'
                />
              </svg>
            </div>
            <h3 className='mb-3 text-xl font-semibold'>Fast Onboarding</h3>
            <p className='text-gray-300'>Quick setup with human support when you need it</p>
          </div>

          {/* Item 4 */}
          <div className='group relative rounded-xl border border-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500'>
            <div className='absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-600 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                />
              </svg>
            </div>
            <h3 className='mb-3 text-xl font-semibold'>Custom Solutions</h3>
            <p className='text-gray-300'>Tailored options for larger or multi-location dealerships</p>
          </div>

          {/* Item 5 */}
          <div className='group relative rounded-xl border border-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-red-500'>
            <div className='absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
              </svg>
            </div>
            <h3 className='mb-3 text-xl font-semibold'>Scalable Tools</h3>
            <p className='text-gray-300'>Add-ons that grow with your business, not your overhead</p>
          </div>

          {/* Empty item to balance grid (optional) */}
          <div className='hidden lg:block'> </div>
        </div>
      </section>
    </div>
  );
};
