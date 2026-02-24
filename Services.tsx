import { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'AI Chatbot Development',
    description: 'Custom AI chatbots for your website, WhatsApp, or app. Automate customer support, lead generation, and sales 24/7.',
    icon: '🤖',
    features: [
      'Custom trained on your business data',
      'Multi-platform integration',
      'Lead capture & qualification',
      '24/7 automated support',
      'Analytics dashboard',
    ],
    pricing: 'Starting from ₹25,000',
    timeline: '7-14 days',
    popular: true,
  },
  {
    id: 2,
    title: 'AI Content Strategy',
    description: 'Complete AI-powered content creation and strategy for your brand. Videos, blogs, social media, and more.',
    icon: '✍️',
    features: [
      'Content calendar creation',
      'AI-generated scripts & copy',
      'SEO optimization',
      'Multi-platform adaptation',
      'Performance tracking',
    ],
    pricing: 'Starting from ₹15,000/month',
    timeline: 'Ongoing',
    popular: false,
  },
  {
    id: 3,
    title: 'Business Process Automation',
    description: 'Identify and automate repetitive tasks in your business. Save 20+ hours per week with smart AI workflows.',
    icon: '⚙️',
    features: [
      'Process audit & mapping',
      'Custom automation setup',
      'Tool integration (Zapier, Make)',
      'Team training included',
      'Ongoing optimization',
    ],
    pricing: 'Starting from ₹40,000',
    timeline: '2-4 weeks',
    popular: true,
  },
  {
    id: 4,
    title: 'AI Marketing Campaigns',
    description: 'Data-driven marketing campaigns powered by AI. Higher conversions, lower costs, better results.',
    icon: '📈',
    features: [
      'Audience research & targeting',
      'AI-generated ad creatives',
      'A/B testing automation',
      'Performance optimization',
      'ROI tracking & reporting',
    ],
    pricing: 'Starting from ₹20,000/month',
    timeline: 'Ongoing',
    popular: false,
  },
  {
    id: 5,
    title: 'AI Training for Teams',
    description: 'Upskill your team with custom AI training programs. Make your entire organization AI-ready.',
    icon: '👥',
    features: [
      'Custom curriculum design',
      'Hands-on workshops',
      'Tool-specific training',
      'Certification included',
      'Post-training support',
    ],
    pricing: 'Starting from ₹50,000',
    timeline: '1-2 weeks',
    popular: false,
  },
  {
    id: 6,
    title: 'AI Consulting & Strategy',
    description: 'Expert guidance on implementing AI in your business. Get a roadmap tailored to your goals.',
    icon: '💡',
    features: [
      'AI readiness assessment',
      'Use case identification',
      'Implementation roadmap',
      'Tool recommendations',
      'Ongoing advisory',
    ],
    pricing: 'Starting from ₹10,000/session',
    timeline: 'Flexible',
    popular: false,
  },
];

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-to-b from-[#0F0F0F] to-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Done-For-You Solutions</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            AI Services That
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> Transform Businesses</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Don't have time to learn? Let our team implement AI solutions for your business. 
            Get expert-level results without the learning curve.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#00BFFF]/50 transition-all duration-300"
            >
              {service.popular && (
                <span className="absolute -top-3 right-6 bg-gradient-to-r from-[#00BFFF] to-blue-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                  POPULAR
                </span>
              )}
              
              <div className="text-5xl mb-6">{service.icon}</div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00BFFF] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6">
                {service.description}
              </p>

              {/* Quick Features */}
              <ul className="space-y-2 mb-6">
                {service.features.slice(0, 3).map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-300 text-sm">
                    <svg className="w-4 h-4 text-[#00BFFF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Pricing & Timeline */}
              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#00BFFF] font-semibold">{service.pricing}</span>
                  <span className="text-gray-500 text-sm">{service.timeline}</span>
                </div>
                <button 
                  onClick={() => setSelectedService(service)}
                  className="w-full bg-white/5 hover:bg-[#00BFFF] text-white hover:text-black font-semibold py-3 rounded-lg border border-white/20 hover:border-[#00BFFF] transition-all"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#00BFFF]/20 via-blue-900/20 to-purple-900/20 border border-[#00BFFF]/30 rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                Not Sure Which Service You Need?
              </h3>
              <p className="text-gray-400 max-w-xl">
                Book a free 15-minute consultation call. We'll analyze your business and recommend the perfect AI solution for your goals.
              </p>
            </div>
            <button 
              onClick={scrollToContact}
              className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-bold px-8 py-4 rounded-xl transition-all whitespace-nowrap flex items-center gap-2"
            >
              Book Free Consultation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
          <div className="bg-[#1a1a1a] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10" onClick={e => e.stopPropagation()}>
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{selectedService.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedService.title}</h3>
                    <span className="text-[#00BFFF] font-semibold">{selectedService.pricing}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="text-gray-400 hover:text-white p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="text-gray-400 mb-8">{selectedService.description}</p>

              {/* Timeline */}
              <div className="bg-white/5 rounded-lg p-4 mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-[#00BFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <span className="text-white font-medium">Typical Timeline: </span>
                  <span className="text-gray-400">{selectedService.timeline}</span>
                </div>
              </div>

              {/* All Features */}
              <h4 className="text-white font-semibold mb-4">What's Included:</h4>
              <ul className="space-y-3 mb-8">
                {selectedService.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#00BFFF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Process */}
              <h4 className="text-white font-semibold mb-4">Our Process:</h4>
              <div className="space-y-4 mb-8">
                {['Discovery Call', 'Strategy & Planning', 'Implementation', 'Testing & Optimization', 'Launch & Support'].map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#00BFFF]/20 text-[#00BFFF] font-bold text-sm flex items-center justify-center">
                      {index + 1}
                    </div>
                    <span className="text-gray-300">{step}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    scrollToContact();
                  }}
                  className="flex-1 bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-bold py-4 rounded-xl transition-all"
                >
                  Get Started
                </button>
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    scrollToContact();
                  }}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold py-4 rounded-xl border border-white/20 transition-all"
                >
                  Ask Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
