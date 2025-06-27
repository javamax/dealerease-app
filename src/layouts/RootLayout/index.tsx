import { NavBar } from '@/components/custom';
import { Link } from 'react-router-dom';

export const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className='m-0 box-border flex h-screen w-screen flex-col overflow-hidden p-0'>
      <header className='border-b border-gray-200/25 shadow-sm'>
        <div className='container mx-auto flex max-w-7xl items-center justify-between'>
          <Link to='/' className='birthstone-regular'>
            DealerEase
          </Link>
          <div className='flex flex-shrink-0 justify-center p-2'>
            <NavBar />
          </div>
        </div>
      </header>
      <div className='flex grow flex-col overflow-auto'>
        <main className='flex grow flex-col'>{children}</main>
        <footer className='flex h-[200px] shrink-0 flex-col border-t border-gray-200/25 text-white'>
          <div className='container mx-auto flex max-w-7xl grow flex-col'>footer</div>
        </footer>
      </div>
    </div>
  );
};
