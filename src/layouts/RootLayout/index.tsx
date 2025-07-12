import { NavBar } from '@/components/custom';
import { Link } from 'react-router-dom';

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill='currentColor' viewBox='0 0 24 24'>
    <path d='M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill='currentColor' viewBox='0 0 24 24'>
    <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill='currentColor' viewBox='0 0 24 24'>
    <path d='M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' />
  </svg>
);

export const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className='m-0 box-border flex h-screen w-screen flex-col overflow-hidden p-0'>
      <header className='border-b border-gray-200/25 shadow-sm'>
        <div className='container mx-auto flex max-w-7xl items-center justify-between'>
          <Link to='/' className='birthstone-regular'>
            <div className='flex items-center gap-4'>
              <img src='/logo.svg' alt='DealerEase Logo' className='h-6 w-auto' />
              <span>DealerEase</span>
            </div>
          </Link>
          <div className='flex flex-shrink-0 justify-center p-2'>
            <NavBar />
          </div>
        </div>
      </header>
      <div className='flex grow flex-col overflow-auto'>
        <main className='flex grow flex-col'>{children}</main>
        <footer className='flex h-[250px] shrink-0 flex-col border-t border-gray-200/25 text-white'>
          <div className='container mx-auto flex max-w-7xl grow flex-col py-4'>
            <p className='mb-8 text-lg text-white'>
              DealerEase handles the grunt work: lead processing, listing creation, and customer communication — now
              powered by AI.
            </p>

            <div className='mb-8 grid grid-cols-2 gap-8 md:grid-cols-4'>
              <div>
                <h3 className='mb-4 text-sm font-semibold tracking-wider text-white uppercase'>Navigation</h3>
                <ul className='space-y-3'>
                  <li>
                    <Link to='/' className='flex items-center text-gray-200/70 hover:text-white'>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to='/testUser/dealerai/chat' className='flex items-center text-gray-200/70 hover:text-white'>
                      AI Agent
                    </Link>
                  </li>
                  <li>
                    <Link to='/about' className='flex items-center text-gray-200/70 hover:text-white'>
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to='/contact' className='flex items-center text-gray-200/70 hover:text-white'>
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to='/faq' className='flex items-center text-gray-200/70 hover:text-white'>
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link to='/login' className='flex items-center text-gray-200/70 hover:text-white'>
                      Log in
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='mb-4 text-sm font-semibold tracking-wider text-white uppercase'>Videos</h3>
                <ul className='space-y-3'>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Product Demos
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Customer Stories
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      How-To Guides
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='mb-4 text-sm font-semibold tracking-wider text-white uppercase'>Features</h3>
                <ul className='space-y-3'>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Bronze
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Silver
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Gold
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Platinum
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='mb-4 text-sm font-semibold tracking-wider text-white uppercase'>Connect</h3>
                <div className='mb-4 flex space-x-4'>
                  <Link to='#' className='text-gray-200/70 hover:text-white'>
                    <TwitterIcon className='h-6 w-6' />
                  </Link>
                  <Link to='#' className='text-gray-200/70 hover:text-white'>
                    <InstagramIcon className='h-6 w-6' />
                  </Link>
                  <Link to='#' className='text-gray-200/70 hover:text-white'>
                    <LinkedinIcon className='h-6 w-6' />
                  </Link>
                </div>
                <ul className='space-y-3'>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Terms of service
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link to='#' className='flex items-center text-gray-200/70 hover:text-white'>
                      License
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className='border-t border-gray-200/25 p-4'>
            <p className='text-center text-sm text-gray-200/70'>&copy; 2025 DealerEase, Inc. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
