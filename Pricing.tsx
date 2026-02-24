const pricingPlans = [
  {
    id: 1,
    name: 'Starter',
    description: 'Perfect for beginners who want to start their AI journey',
    price: 2999,
    originalPrice: 5999,
    billing: 'one-time',
    features: [
      'AI Fundamentals Masterclass',
      '8+ hours of video content',
      'Lifetime access',
      'Certificate of completion',
      'Community access',
      '30-day email support',
    ],
    notIncluded: [
      'Advanced courses',
      '1-on-1 mentorship',
      'Priority support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    id: 2,
    name: 'Professional',
    description: 'Best for freelancers and creators ready to monetize AI',
    price: 9999,
    originalPrice: 19999,
    billing: 'one-time',
    features: [
      'All Starter features',
      '5 Premium courses included',
      '50+ hours of content',
      'All future course updates',
      'Private Discord community',
      '500+ prompt templates',
      '90-day priority support',
      'Monthly live Q&A sessions',
    ],
    notIncluded: [
      '1-on-1 mentorship',
    ],
    cta: 'Go Professional',
    popular: true,
  },
  {
    id: 3,
    name: 'Elite',
    description: 'For serious learners who want personalized guidance',
    price: 24999,
    originalPrice: 49999,
    billing: 'one-time',
    features: [
      'All Professional features',
      'All current + future courses',
      '4x 1-on-1 mentorship calls',
      'Custom learning roadmap',
      'Direct WhatsApp support',
      'Resume/portfolio review',
      'Job/client referrals',
      'Lifetime priority support',
    ],
    notIncluded: [],
    cta: 'Join Elite',
    popular: false,
  },
];

export function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-[#141414] to-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Pricing Plans</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Invest in Your
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> AI Future</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Choose the plan that fits your goals. All plans include lifetime access, 
            no recurring fees, and our 7-day money-back guarantee.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#00BFFF]/20 to-transparent border-2 border-[#00BFFF]/50 scale-105'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#00BFFF] to-blue-500 text-black text-sm font-bold px-6 py-2 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-4xl font-bold text-white">₹{plan.price.toLocaleString()}</span>
                  <span className="text-gray-500 line-through">₹{plan.originalPrice.toLocaleString()}</span>
                </div>
                <span className="text-green-400 text-sm font-medium">
                  Save {Math.round((1 - plan.price / plan.originalPrice) * 100)}% Today
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#00BFFF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-500">
                    <svg className="w-5 h-5 text-gray-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full font-bold py-4 rounded-xl transition-all ${
                  plan.popular
                    ? 'bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className="mt-16 bg-white/5 border border-white/10 rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Need AI Services for Your Business?</h3>
              <p className="text-gray-400 max-w-xl">
                Custom AI solutions, team training, and done-for-you services. 
                Get a personalized quote based on your specific requirements.
              </p>
            </div>
            <button 
              onClick={scrollToContact}
              className="bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-gray-200 transition-all whitespace-nowrap"
            >
              Get Custom Quote
            </button>
          </div>
        </div>

        {/* Guarantees */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 lg:gap-16">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-gray-300">7-Day Money-Back Guarantee</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-gray-300">Secure Payment</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-gray-300">Instant Access</span>
          </div>
        </div>
      </div>
    </section>
  );
}
