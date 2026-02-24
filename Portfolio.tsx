import { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: 'E-commerce AI Chatbot',
    client: 'Fashion Brand',
    category: 'chatbot',
    description: 'Built a custom AI chatbot that handles customer queries, product recommendations, and order tracking 24/7.',
    results: ['65% reduction in support tickets', '40% increase in conversion rate', '₹2L+ saved monthly'],
    image: '🛒',
    tags: ['ChatGPT', 'WhatsApp', 'E-commerce'],
  },
  {
    id: 2,
    title: 'Content Automation System',
    client: 'EdTech Startup',
    category: 'automation',
    description: 'Automated content creation workflow that generates blog posts, social media content, and email sequences.',
    results: ['10x content output', '80% time savings', '3x organic traffic growth'],
    image: '📝',
    tags: ['GPT-4', 'Make.com', 'Content'],
  },
  {
    id: 3,
    title: 'AI Sales Assistant',
    client: 'Real Estate Agency',
    category: 'chatbot',
    description: 'AI-powered lead qualification bot that pre-qualifies buyers and schedules property viewings automatically.',
    results: ['200+ leads qualified/month', '50% faster response time', '35% more viewings booked'],
    image: '🏠',
    tags: ['Lead Gen', 'Automation', 'Sales'],
  },
  {
    id: 4,
    title: 'Marketing Campaign Automation',
    client: 'SaaS Company',
    category: 'marketing',
    description: 'End-to-end AI marketing automation including ad copy generation, A/B testing, and performance optimization.',
    results: ['45% lower CAC', '2.5x ROAS improvement', '60% less time on ads'],
    image: '📊',
    tags: ['Meta Ads', 'AI Copy', 'Analytics'],
  },
  {
    id: 5,
    title: 'Team AI Training Program',
    client: 'Digital Agency',
    category: 'training',
    description: 'Comprehensive AI training for a 50-person team covering ChatGPT, Midjourney, and automation tools.',
    results: ['100% team adoption', '30% productivity increase', 'New AI service offerings'],
    image: '👥',
    tags: ['Training', 'Workshop', 'Team'],
  },
  {
    id: 6,
    title: 'AI Video Production Pipeline',
    client: 'YouTube Creator',
    category: 'content',
    description: 'Complete AI-powered video production workflow from scripting to editing assistance and thumbnail generation.',
    results: ['3x upload frequency', '2x average views', '70% time savings'],
    image: '🎬',
    tags: ['Video', 'AI Tools', 'Creator'],
  },
];

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'chatbot', label: 'AI Chatbots' },
  { id: 'automation', label: 'Automation' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'content', label: 'Content' },
  { id: 'training', label: 'Training' },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Our Work</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Real Results for
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> Real Businesses</span>
          </h2>
          <p className="text-gray-400 text-lg">
            See how we've helped businesses like yours leverage AI to save time, cut costs, and scale faster. 
            These aren't just case studies — they're success stories.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-[#00BFFF] text-black'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl overflow-hidden hover:border-[#00BFFF]/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="h-48 bg-gradient-to-br from-[#00BFFF]/20 to-blue-900/30 flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{item.image}</span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="text-[#00BFFF] text-sm font-medium mb-2">{item.client}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00BFFF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {item.description}
                </p>

                {/* Results */}
                <div className="space-y-2 mb-4">
                  {item.results.map((result, index) => (
                    <div key={index} className="flex items-center gap-2 text-green-400 text-sm">
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                      </svg>
                      {result}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="bg-white/5 text-gray-400 text-xs px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#00BFFF]/10 to-blue-900/10 border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '200+', label: 'Projects Completed' },
              { number: '₹5Cr+', label: 'Revenue Generated for Clients' },
              { number: '50,000+', label: 'Hours Saved' },
              { number: '98%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-3xl sm:text-4xl font-bold text-[#00BFFF] mb-2">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
