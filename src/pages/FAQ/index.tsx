import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

export const FAQ = () => {
  return (
    <div className='container mx-auto flex max-w-7xl grow flex-col px-4 py-12 text-white'>
      <section className='mb-16 space-y-4'>
        <div className='mb-2 inline-flex items-center gap-3'>
          <div className='h-0.5 w-12 bg-white' />
          <span className='font-medium tracking-wider text-white'>Dealer Ease AI</span>
        </div>
        <h1 className='text-5xl leading-[1.15] font-bold tracking-tight text-white uppercase'>
          Frequently Asked Questions
        </h1>
        <blockquote className='border-l-2 border-white pl-8 text-xl font-light text-white/70 italic'>
          "Find quick answers to common questions about our AI-powered solutions designed specifically for automotive
          dealerships. Can't find what you need? Our support team is always ready to help."
        </blockquote>
      </section>

      <Accordion type='single' collapsible className='w-full space-y-4' defaultValue='item-1'>
        {/* FAQ Item 1 */}
        <AccordionItem
          value='item-1'
          className='group rounded-xl border border-gray-200/25 px-6 hover:border-blue-500 data-[state=open]:border-blue-500'
        >
          <AccordionTrigger className='text-left text-xl font-semibold hover:no-underline'>
            <h3 className='text-left text-xl font-semibold'>Is DealerEase really powered by AI?</h3>
          </AccordionTrigger>
          <AccordionContent className='pt-4 text-gray-300'>
            Yes. All core features — like description generation, voice answering, fraud detection, and photo cleanup —
            use machine learning and natural language models designed specifically for dealership use cases.
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 2 */}
        <AccordionItem
          value='item-2'
          className='group rounded-xl border border-gray-200/25 px-6 hover:border-blue-500 data-[state=open]:border-blue-500'
        >
          <AccordionTrigger className='text-left text-xl font-semibold hover:no-underline'>
            <h3 className='text-left text-xl font-semibold'>How does the AI voice assistant work?</h3>
          </AccordionTrigger>
          <AccordionContent className='pt-4 text-gray-300'>
            Our AI answers inbound calls, responds to questions about your inventory or financing, and can schedule
            appointments or transfer to a human. It works 24/7 and supports multiple languages.
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 3 */}
        <AccordionItem
          value='item-3'
          className='group rounded-xl border border-gray-200/25 px-6 hover:border-blue-500 data-[state=open]:border-blue-500'
        >
          <AccordionTrigger className='text-left text-xl font-semibold hover:no-underline'>
            <h3 className='text-left text-xl font-semibold'>
              Can DealerEase really generate listings from just a VIN?
            </h3>
          </AccordionTrigger>
          <AccordionContent className='pt-4 text-gray-300'>
            Yes — just enter the VIN and a few optional fields (like mileage, price, title), and our AI builds a
            full-length, professional vehicle description for your website and a short version for social platforms.
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 4 */}
        <AccordionItem
          value='item-4'
          className='group rounded-xl border border-gray-200/25 px-6 hover:border-blue-500 data-[state=open]:border-blue-500'
        >
          <AccordionTrigger className='text-left text-xl font-semibold hover:no-underline'>
            <h3 className='text-left text-xl font-semibold'>How secure is the document verifier?</h3>
          </AccordionTrigger>
          <AccordionContent className='pt-4 text-gray-300'>
            <p>
              Uploaded documents are encrypted and scanned in a secure environment. The AI flags potential red flags
              like template fraud, mismatched fonts, or inconsistent data — helping protect you from financing fraud.
            </p>
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 5 */}
        <AccordionItem
          value='item-5'
          className='group rounded-xl border border-gray-200/25 px-6 hover:border-blue-500 data-[state=open]:border-blue-500'
        >
          <AccordionTrigger className='text-left text-xl font-semibold hover:no-underline'>
            <h3 className='text-left text-xl font-semibold'>How are voice minutes, texts, and emails counted?</h3>
          </AccordionTrigger>
          <AccordionContent className='pt-4 text-gray-300'>
            <p>Voice: Billed per minute of AI talk time (inbound or outbound).</p>
            <br />
            <p>
              Texts/Emails: Counted per outbound message. Inbound messages that don't trigger a response don't count
              against your quota.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-6'> </AccordionItem>
      </Accordion>

      {/* CTA Section */}
      <div className='mt-16 rounded-xl border border-gray-200/25 p-8 text-center'>
        <h3 className='mb-4 text-2xl font-bold'>Still have questions?</h3>
        <p className='mb-6 text-lg text-white/90'>We're here to help you get the most out of DealerEase.</p>
        <Button size='lg' variant='default' className='cursor-pointer'>
          Contact Support
        </Button>
      </div>
    </div>
  );
};
