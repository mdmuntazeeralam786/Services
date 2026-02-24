import { useState } from 'react';

const resources = [
  {
    id: 1,
    title: '100+ ChatGPT Prompts for Business',
    description: 'Ready-to-use prompts for marketing, sales, content creation, and productivity.',
    type: 'PDF Guide',
    downloads: '5,000+',
    icon: '📄',
  },
  {
    id: 2,
    title: 'AI Tools Starter Kit',
    description: 'Curated list of 50+ best AI tools with tutorials and use cases for each.',
    type: 'Resource List',
    downloads: '3,500+',
    icon: '🧰',
  },
  {
    id: 3,
    title: 'AI Income Blueprint',
    description: '7 proven ways to start earning with AI skills — even as a complete beginner.',
    type: 'Video Training',
    downloads: '8,000+',
    icon: '🎬',
  },
];

export function Resources() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1500);
  };

  return (
    <section id="resources" className="py-20 lg:py-32 bg-gradient-to-b from-[#141414] to-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Free Resources</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Start Your AI Journey
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> For Free</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Get instant access to premium AI resources, templates, and training — absolutely free. 
            No credit card required. Just enter your email and start learning.
          </p>
        </div>

        {/* Main Lead Magnet */}
        <div className="bg-gradient-to-br from-[#00BFFF]/20 via-blue-900/20 to-purple-900/20 border border-[#00BFFF]/30 rounded-3xl p-8 lg:p-12 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#00BFFF]/10 border border-[#00BFFF]/30 rounded-full px-4 py-2 mb-6">
                <span className="text-[#00BFFF] text-sm font-medium">🔥 Most Popular Download</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                The Complete AI Starter Pack
              </h3>
              
              <p className="text-gray-400 mb-6">
                Everything you need to start using AI today. This comprehensive pack includes prompts, 
                tool recommendations, tutorials, and step-by-step guides.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  '100+ Copy-Paste Prompts for Any Task',
                  '50+ Best AI Tools (with tutorials)',
                  'AI Income Roadmap (7 Ways to Earn)',
                  'Prompt Engineering Cheat Sheet',
                  'Exclusive Video Training Access',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-white">
                    <svg className="w-5 h-5 text-[#00BFFF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Email Form */}
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#00BFFF] transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-bold px-8 py-4 rounded-xl transition-all disabled:opacity-50 whitespace-nowrap"
                  >
                    {isSubmitting ? 'Sending...' : 'Get Free Access'}
                  </button>
                </form>
              ) : (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
                  <svg className="w-12 h-12 text-green-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h4 className="text-white font-bold text-lg mb-2">Check Your Inbox!</h4>
                  <p className="text-gray-400">Your AI Starter Pack is on its way. Check your email in the next few minutes.</p>
                </div>
              )}

              <p className="text-gray-500 text-sm mt-4">
                🔒 We respect your privacy. No spam, ever. Unsubscribe anytime.
              </p>
            </div>

            {/* Visual */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00BFFF]/20 rounded-full blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-[#00BFFF]/30 to-blue-900/30 border border-white/20 rounded-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform">
                  <div className="text-8xl mb-4">📦</div>
                  <div className="text-white font-bold text-xl">AI Starter Pack</div>
                  <div className="text-[#00BFFF]">₹4,999 Value — FREE</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#00BFFF]/50 transition-all"
            >
              <div className="text-5xl mb-4">{resource.icon}</div>
              <span className="text-[#00BFFF] text-sm font-medium">{resource.type}</span>
              <h3 className="text-lg font-bold text-white mt-2 mb-3 group-hover:text-[#00BFFF] transition-colors">
                {resource.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {resource.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">{resource.downloads} downloads</span>
                <button className="text-[#00BFFF] font-medium text-sm hover:underline">
                  Download Free →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Join 15,000+ subscribers getting weekly AI tips</p>
          <div className="flex justify-center items-center gap-2">
            <div className="flex -space-x-3">
              {['😊', '🤓', '😎', '🧑‍💻', '👩‍💼'].map((emoji, index) => (
                <div key={index} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00BFFF]/30 to-blue-900/30 border-2 border-[#0F0F0F] flex items-center justify-center text-lg">
                  {emoji}
                </div>
              ))}
            </div>
            <span className="text-gray-400 ml-2">+15,000 others</span>
          </div>
        </div>
      </div>
    </section>
  );
}
