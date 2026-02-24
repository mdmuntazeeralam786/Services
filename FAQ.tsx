import { useState } from 'react';

const faqs = [
  {
    question: 'Do I need any technical background to learn AI?',
    answer: 'Absolutely not! Our courses are designed for complete beginners. We explain everything in simple, everyday language. If you can use a smartphone and browse the internet, you can learn AI with us.',
  },
  {
    question: 'How long do I have access to the courses?',
    answer: 'You get lifetime access to all courses you purchase. This includes all future updates and new content added to those courses. Learn at your own pace, revisit whenever you need.',
  },
  {
    question: 'What if the course doesn\'t work for me?',
    answer: 'We offer a 7-day money-back guarantee. If you\'re not satisfied for any reason, just email us within 7 days of purchase and we\'ll refund 100% of your payment. No questions asked.',
  },
  {
    question: 'How are the courses delivered?',
    answer: 'All courses are delivered online through our learning platform. You can access them on any device — laptop, tablet, or mobile. Video lessons, downloadable resources, and community access are all included.',
  },
  {
    question: 'Can I get a certificate after completing a course?',
    answer: 'Yes! All our courses come with a certificate of completion. You can add it to your LinkedIn profile, resume, or portfolio to showcase your AI skills.',
  },
  {
    question: 'What AI tools will I learn to use?',
    answer: 'Depending on the course, you\'ll learn tools like ChatGPT, Claude, Midjourney, DALL-E, Runway, Make.com, Zapier, and many more. We constantly update our curriculum to include the latest tools.',
  },
  {
    question: 'Do you offer payment plans or EMI options?',
    answer: 'Yes! We offer flexible payment options including EMI through major credit cards. Contact us for details on payment plans for higher-priced courses and bundles.',
  },
  {
    question: 'How is AI service pricing calculated?',
    answer: 'Service pricing depends on the scope and complexity of your project. We offer a free 15-minute consultation to understand your needs and provide a custom quote. No hidden fees, no surprises.',
  },
  {
    question: 'Can I hire you for my company\'s AI training?',
    answer: 'Absolutely! We offer custom corporate training programs for teams of all sizes. We\'ll design a curriculum based on your industry, tools, and specific use cases. Contact us for a proposal.',
  },
  {
    question: 'How can I contact you for support?',
    answer: 'You can reach us via email at support@aistarterpro.com, through our contact form, or via Instagram DM. For premium plan members, we also offer WhatsApp support and priority response times.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-32 bg-[#0F0F0F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Got Questions?
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> We've Got Answers.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about our courses, services, and how we can help you succeed with AI.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-xl overflow-hidden transition-all ${
                openIndex === index 
                  ? 'border-[#00BFFF]/50 bg-[#00BFFF]/5' 
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-semibold pr-4 ${
                  openIndex === index ? 'text-[#00BFFF]' : 'text-white'
                }`}>
                  {faq.question}
                </span>
                <svg 
                  className={`w-5 h-5 text-[#00BFFF] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a 
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-[#00BFFF] font-semibold hover:underline"
          >
            Contact our support team
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
