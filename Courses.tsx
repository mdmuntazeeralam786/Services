import { useState } from 'react';

const courses = [
  {
    id: 1,
    title: 'AI Fundamentals Masterclass',
    description: 'Start your AI journey from scratch. Learn the core concepts, tools, and applications that are transforming every industry.',
    price: 2999,
    originalPrice: 5999,
    duration: '8 Hours',
    lessons: 42,
    students: 3200,
    rating: 4.9,
    level: 'Beginner',
    category: 'fundamentals',
    image: '🤖',
    features: ['Lifetime Access', 'Certificate', 'Community Access', '24/7 Support'],
    bestseller: true,
  },
  {
    id: 2,
    title: 'ChatGPT & Prompt Engineering Pro',
    description: 'Master the art of prompt engineering. Write prompts that get exactly what you want from AI every single time.',
    price: 3999,
    originalPrice: 7999,
    duration: '12 Hours',
    lessons: 65,
    students: 5100,
    rating: 4.9,
    level: 'Intermediate',
    category: 'prompting',
    image: '💬',
    features: ['500+ Prompt Templates', 'Real Projects', 'Private Discord', 'Updates Included'],
    bestseller: true,
  },
  {
    id: 3,
    title: 'AI Content Creation Blueprint',
    description: 'Create viral content 10x faster using AI. Master content for YouTube, Instagram, LinkedIn, and more.',
    price: 4999,
    originalPrice: 9999,
    duration: '15 Hours',
    lessons: 78,
    students: 2800,
    rating: 4.8,
    level: 'All Levels',
    category: 'content',
    image: '🎬',
    features: ['Content Templates', 'AI Tool Stack', 'Growth Strategies', 'Case Studies'],
    bestseller: false,
  },
  {
    id: 4,
    title: 'AI for Business Automation',
    description: 'Automate 80% of repetitive business tasks. Save 20+ hours weekly with smart AI workflows.',
    price: 5999,
    originalPrice: 11999,
    duration: '18 Hours',
    lessons: 92,
    students: 1900,
    rating: 4.9,
    level: 'Intermediate',
    category: 'business',
    image: '⚡',
    features: ['Automation Templates', '1-on-1 Support', 'Tool Recommendations', 'ROI Calculator'],
    bestseller: false,
  },
  {
    id: 5,
    title: 'AI Freelancing Launchpad',
    description: 'Start your AI freelancing career. Learn to sell AI services and build a 6-figure income stream.',
    price: 6999,
    originalPrice: 13999,
    duration: '20 Hours',
    lessons: 110,
    students: 1500,
    rating: 4.9,
    level: 'All Levels',
    category: 'business',
    image: '💰',
    features: ['Client Templates', 'Pricing Strategies', 'Portfolio Building', 'Sales Scripts'],
    bestseller: true,
  },
  {
    id: 6,
    title: 'AI Image & Video Generation',
    description: 'Create stunning visuals with Midjourney, DALL-E, Runway, and more. No design skills needed.',
    price: 3499,
    originalPrice: 6999,
    duration: '10 Hours',
    lessons: 55,
    students: 2400,
    rating: 4.8,
    level: 'Beginner',
    category: 'content',
    image: '🎨',
    features: ['Prompt Libraries', 'Style Guides', 'Commercial License Tips', 'Project Files'],
    bestseller: false,
  },
];

const categories = [
  { id: 'all', label: 'All Courses' },
  { id: 'fundamentals', label: 'AI Fundamentals' },
  { id: 'prompting', label: 'Prompt Engineering' },
  { id: 'content', label: 'Content Creation' },
  { id: 'business', label: 'Business & Freelancing' },
];

export function Courses() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section id="courses" className="py-20 lg:py-32 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Learn & Grow</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            AI Courses That Actually
            <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> Get Results</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Practical, hands-on courses designed to help you master AI skills and start earning faster. 
            No fluff, no theory overload — just real skills you can use today.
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

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl overflow-hidden hover:border-[#00BFFF]/50 transition-all duration-300"
            >
              {/* Course Image/Icon */}
              <div className="relative h-48 bg-gradient-to-br from-[#00BFFF]/20 to-blue-900/30 flex items-center justify-center">
                <span className="text-7xl">{course.image}</span>
                {course.bestseller && (
                  <span className="absolute top-4 left-4 bg-[#00BFFF] text-black text-xs font-bold px-3 py-1 rounded-full">
                    BESTSELLER
                  </span>
                )}
                <span className="absolute top-4 right-4 bg-black/50 text-white text-xs font-medium px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00BFFF] transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {course.lessons} Lessons
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white font-medium">{course.rating}</span>
                  <span className="text-gray-500">({course.students.toLocaleString()} students)</span>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-white">₹{course.price.toLocaleString()}</span>
                    <span className="text-gray-500 line-through text-sm">₹{course.originalPrice.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-semibold px-4 py-2 rounded-lg transition-all text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all">
            View All 50+ Courses
          </button>
        </div>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedCourse(null)}>
          <div className="bg-[#1a1a1a] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10" onClick={e => e.stopPropagation()}>
            <div className="relative h-48 bg-gradient-to-br from-[#00BFFF]/30 to-blue-900/40 flex items-center justify-center">
              <span className="text-8xl">{selectedCourse.image}</span>
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                {selectedCourse.bestseller && (
                  <span className="bg-[#00BFFF] text-black text-xs font-bold px-3 py-1 rounded-full">BESTSELLER</span>
                )}
                <span className="bg-white/10 text-white text-xs font-medium px-3 py-1 rounded-full">{selectedCourse.level}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{selectedCourse.title}</h3>
              <p className="text-gray-400 mb-6">{selectedCourse.description}</p>

              {/* Course Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-[#00BFFF] font-bold text-xl">{selectedCourse.duration}</div>
                  <div className="text-gray-500 text-sm">Duration</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-[#00BFFF] font-bold text-xl">{selectedCourse.lessons}</div>
                  <div className="text-gray-500 text-sm">Lessons</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-[#00BFFF] font-bold text-xl">{selectedCourse.rating}★</div>
                  <div className="text-gray-500 text-sm">Rating</div>
                </div>
              </div>

              {/* What's Included */}
              <h4 className="text-white font-semibold mb-3">What's Included:</h4>
              <ul className="space-y-2 mb-6">
                {selectedCourse.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-300">
                    <svg className="w-5 h-5 text-[#00BFFF]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Price & Enroll */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-white">₹{selectedCourse.price.toLocaleString()}</span>
                    <span className="text-gray-500 line-through">₹{selectedCourse.originalPrice.toLocaleString()}</span>
                  </div>
                  <span className="text-green-400 text-sm">Save {Math.round((1 - selectedCourse.price / selectedCourse.originalPrice) * 100)}% Today</span>
                </div>
                <button className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-bold px-8 py-3 rounded-xl transition-all">
                  Enroll Now
                </button>
              </div>

              {/* Guarantee */}
              <div className="mt-6 bg-white/5 rounded-lg p-4 flex items-center gap-3">
                <svg className="w-10 h-10 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <div className="text-white font-semibold">7-Day Money-Back Guarantee</div>
                  <div className="text-gray-400 text-sm">Not satisfied? Get a full refund within 7 days. No questions asked.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
