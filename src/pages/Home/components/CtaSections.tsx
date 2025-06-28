import { NeuralNetworkBackground } from '@/components/custom';
import { Button } from '@/components/ui/button';
import { IconCarOutline } from '@/assets/icons/CarOutline';
import { motion } from 'framer-motion';

export const CtaSections = ({ mainRef }: { mainRef: React.RefObject<HTMLElement | null> }) => {
  const scrollToTop = () => {
    mainRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section className='relative flex min-h-[calc(100vh-53px)] flex-col'>
      {/* <div className='absolute inset-0 z-0 flex items-center'>
        <NeuralNetworkBackground />
        <IconCarOutline style={{ fontSize: 900, color: '#93c5fd', opacity: 0.3 }} />
      </div> */}

      <div className='absolute inset-0 z-0 flex items-center'>
        <NeuralNetworkBackground />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3, scale: [1, 1.015, 1] }}
          transition={{
            opacity: { duration: 3, ease: 'easeInOut' },
            scale: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          style={{ fontSize: 800, color: '#93c5fd' }}
        >
          <IconCarOutline />
        </motion.div>
      </div>

      {/* Контент поверх фона */}
      <div className='relative z-9 container mx-auto flex max-w-7xl grow flex-col items-end justify-center text-end'>
        <h1 className='mb-6 text-4xl leading-tight font-bold text-white md:text-5xl lg:text-5xl'>
          AI Automation for Car Dealerships
        </h1>
        <p className='mb-8 max-w-2xl text-lg text-gray-200/70 md:text-xl'>
          DealerEase handles the grunt work: lead processing, listing creation, and customer communication — now powered
          by AI.
        </p>
        <div className='flex flex-col gap-2 sm:flex-row'>
          <Button variant='default' className='cursor-pointer' size='lg' onClick={scrollToTop}>
            Get Started
          </Button>
          <Button variant='secondary' className='cursor-pointer' size='lg'>
            Read More
          </Button>
        </div>
      </div>
    </section>
  );
};
