import { Button } from '@/components/ui/button';
import { CheckIcon } from 'lucide-react';
import { useRef } from 'react';

const data = {
  title: 'Превращаем данные в действия',
  subtitle: [
    'Ключевая ценность',
    'Каждая страница TrendBook = конкретное задание для дизайнера, байера или маркетолога',
  ],
  cards: [
    {
      key: 'bronze',
      title: 'Bronze',
      href: '#',
      priceMonthly: '259$',
      features: ['For Small Lots', '40 Vehicule Descriptions', '200 Email/Textup', '100 Ai Voice'],
      featured: false,
      button: 'Subscribe',
    },
    {
      key: 'silver',
      title: 'Silver',
      href: '#',
      priceMonthly: '399$',
      features: [
        'For Growing Dealerships',
        '100 Vehicle Descriptions',
        '500 Email/Text Follow-ups',
        '300 AI Voice Minutes',
      ],
      featured: false,
      button: 'Subscribe',
    },
    {
      key: 'gold',
      title: 'Gold',
      href: '#',
      priceMonthly: '599$',
      features: ['Unlimited Listings', '2,000 Email/Text Volume', '1,500 AI Voice Minutes'],
      featured: true,
      button: 'Subscribe',
    },
    // {
    //   key: 'platinum',
    //   title: 'Platinum',
    //   href: '#',
    //   priceMonthly: '599$',
    //   description: 'Сценарии на 3 года + план эксклюзивных капсул',
    //   features: ['Custom built for Enterprise & Multi-Location Dealers', 'Contact us to build your custom plan'],
    //   featured: true,
    //   button: 'Subscribe',
    // },
  ],
};

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export const Home = () => {
  const tiers = data.cards;
  const maxFeatures = Math.max(...tiers.map((tier) => tier.features!.length));
  const mainRef = useRef<HTMLElement>(null);

  const scrollToTop = () => {
    mainRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };
  return (
    <>
      <section className='flex min-h-[calc(100vh-53px)] flex-col'>
        <div className='container mx-auto flex max-w-7xl grow flex-col items-center justify-center text-center'>
          <h1 className='mb-6 text-4xl leading-tight font-bold md:text-5xl lg:text-6xl'>
            AI Automation for Car Dealerships
          </h1>
          <p className='mb-8 max-w-2xl text-lg text-gray-200/70 md:text-xl'>
            DealerEase handles the grunt work: lead processing, listing creation, and customer communication — now
            powered by AI.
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

      <section ref={mainRef} className='flex min-h-[calc(100vh-53px)] shrink-0 flex-col text-white'>
        <div className='container mx-auto flex max-w-7xl grow flex-col px-4 py-12'>
          <h1 className='mb-4 text-center text-4xl leading-tight font-bold md:text-5xl lg:text-5xl'>
            DealerEase Features & Pricing
          </h1>
          <div className='mb-8 text-center text-lg text-gray-200/70 md:text-xl'>
            Whether you’re a small lot or managing multiple locations, DealerEase offers flexible packages to match your
            dealership’s size and growth.
          </div>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
            {tiers.map((tier) => (
              <div
                key={tier.key}
                className={classNames(
                  'flex flex-col rounded-3xl border border-gray-200/25 p-8 sm:p-10',
                  `min-h-[${maxFeatures * 2.5}rem]`,
                )}
                style={{ minHeight: `${maxFeatures * 2.5}rem` }}
              >
                <div>
                  <h3 className={classNames('text-gray-100', 'text-xl font-semibold')}>{tier.title}</h3>

                  <p className='mt-4 flex items-baseline gap-x-2'>
                    <span className={classNames('text-white', 'text-5xl font-bold tracking-tight')}>
                      {tier.priceMonthly}
                    </span>
                    <span className={classNames('text-gray-300', 'text-lg')}>/mo</span>
                  </p>
                </div>

                <ul role='list' className={classNames('text-gray-300', 'mt-8 flex-grow space-y-3 text-base')}>
                  {tier.features!.map((feature) => (
                    <li key={feature} className='flex gap-x-3'>
                      <CheckIcon
                        aria-hidden='true'
                        className={classNames('text-gray-100', 'mt-0.5 h-5 w-5 flex-none')}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  aria-describedby={tier.key}
                  size='lg'
                  variant='default'
                  className='mt-8 cursor-pointer'
                  // onClick={showModal}
                >
                  {tier.button}
                </Button>
              </div>
            ))}
          </div>
          {/* Секция кастомных решений */}
          <div className='mt-12 rounded-3xl border border-gray-200/25 bg-gradient-to-br p-8 text-center sm:p-12'>
            <h2 className='mb-4 text-3xl font-bold text-white sm:text-4xl'>Build Your Platinum Package</h2>
            <p className='mx-auto mb-6 max-w-2xl text-lg text-gray-200/70'>
              Mix and match features for dealership networks - pay only for what you'll actually use.
            </p>
            <div className='flex flex-col items-center gap-4 sm:flex-row sm:justify-center'>
              <Button size='lg' variant='default' className='cursor-pointer'>
                Package Builder
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
