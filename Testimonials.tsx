const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Freelance Content Writer',
    image: '👩‍💼',
    rating: 5,
    text: 'Before AI Starter Pro, I was struggling to keep up with client demands. Now I deliver 3x more content in half the time. My income has literally doubled in 3 months!',
    highlight: 'Income doubled in 3 months',
    course: 'AI Content Creation Blueprint',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Small Business Owner',
    image: '👨‍💼',
    rating: 5,
    text: 'The AI chatbot service transformed my e-commerce business. Customer support tickets dropped by 70%, and my team now focuses on growth instead of answering repetitive questions.',
    highlight: '70% reduction in support tickets',
    course: 'AI Chatbot Service',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    role: 'Digital Marketing Student',
    image: '👩‍🎓',
    rating: 5,
    text: 'As a student with zero tech background, I was nervous about learning AI. Muntazeer sir makes everything so simple! I landed my first freelance client within 2 weeks of completing the course.',
    highlight: 'First client in 2 weeks',
    course: 'AI Freelancing Launchpad',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    role: 'YouTube Creator (500K subs)',
    image: '🎬',
    rating: 5,
    text: 'The AI video production workflow cut my editing time by 60%. I went from uploading twice a week to daily uploads. My channel growth has been insane since then.',
    highlight: '60% time savings on editing',
    course: 'AI Content Creation Blueprint',
  },
  {
    id: 5,
    name: 'Neha Gupta',
    role: 'HR Manager',
    image: '👩‍💻',
    rating: 5,
    text: 'Got our entire HR team trained on AI tools. The team training program was excellent — practical, hands-on, and immediately applicable. We automated our entire recruitment screening process.',
    highlight: 'Automated recruitment screening',
    course: 'AI Training for Teams',
  },
  {
    id: 6,
    name: 'Amit Kumar',
    role: 'Real Estate Agent',
    image: '🏠',
    rating: 5,
    text: 'The AI lead qualification bot is a game-changer. It handles initial inquiries 24/7 and only sends me qualified leads. My conversion rate has improved by 40%.',
    highlight: '40% better conversion rate',
    course: 'AI Chatbot Service',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Success Stories</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Don't Just Take Our Word.
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> Hear From Them.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Real stories from real people who transformed their careers and businesses with AI. 
            These could be your results too.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl p-6 hover:border-[#00BFFF]/30 transition-all"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Highlight Badge */}
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-3 py-1 mb-4">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                <span className="text-green-400 text-sm font-medium">{testimonial.highlight}</span>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Course Tag */}
              <div className="mb-6">
                <span className="bg-[#00BFFF]/10 text-[#00BFFF] text-xs font-medium px-3 py-1 rounded-full">
                  {testimonial.course}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00BFFF]/30 to-blue-900/30 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">4.9/5</div>
            <div className="text-gray-400 text-sm">Average Rating</div>
          </div>
          <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">10,000+</div>
            <div className="text-gray-400 text-sm">Happy Students</div>
          </div>
          <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">200+</div>
            <div className="text-gray-400 text-sm">Business Clients</div>
          </div>
          <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">98%</div>
            <div className="text-gray-400 text-sm">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
