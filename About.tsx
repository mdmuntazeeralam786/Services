export function About() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 lg:py-32 bg-gradient-to-b from-[#0F0F0F] to-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00BFFF]/30 to-blue-900/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-8 lg:p-12">
              {/* Profile Image Placeholder */}
              <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#00BFFF] to-blue-600 flex items-center justify-center">
                <span className="text-7xl">👨‍💻</span>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Muntazeer Alam</h3>
                <p className="text-[#00BFFF] font-medium mb-6">AI Educator & Service Provider</p>
                
                {/* Social Links */}
                <div className="flex justify-center gap-4">
                  {[
                    { icon: 'instagram', label: 'Instagram' },
                    { icon: 'youtube', label: 'YouTube' },
                    { icon: 'linkedin', label: 'LinkedIn' },
                    { icon: 'twitter', label: 'Twitter' },
                  ].map((social) => (
                    <a
                      key={social.icon}
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00BFFF] hover:border-[#00BFFF]/50 transition-all"
                    >
                      {social.icon === 'instagram' && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      )}
                      {social.icon === 'youtube' && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      )}
                      {social.icon === 'linkedin' && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      )}
                      {social.icon === 'twitter' && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00BFFF]">10K+</div>
                  <div className="text-gray-500 text-xs">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00BFFF]">5+</div>
                  <div className="text-gray-500 text-xs">Years Exp.</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00BFFF]">200+</div>
                  <div className="text-gray-500 text-xs">Clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-wider">Meet Your Instructor</span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              I Help People
              <span className="bg-gradient-to-r from-[#00BFFF] to-blue-400 bg-clip-text text-transparent"> Win With AI</span>
            </h2>

            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                Hi, I'm <span className="text-white font-semibold">Muntazeer Alam</span> — an AI educator, consultant, and service provider 
                on a mission to make AI accessible to everyone.
              </p>
              
              <p>
                I started my journey 5+ years ago when I realized that AI wasn't just the future — it was the present. 
                Since then, I've trained over <span className="text-[#00BFFF]">10,000+ students</span> and helped 
                <span className="text-[#00BFFF]"> 200+ businesses</span> implement AI solutions that actually work.
              </p>

              <p>
                My teaching philosophy is simple: <span className="text-white font-semibold">No jargon. No fluff. Just results.</span> 
                Whether you're a complete beginner or a business owner looking to scale, I break down complex AI concepts 
                into simple, actionable steps.
              </p>

              <p>
                I've seen students go from zero tech knowledge to landing high-paying freelance clients. 
                I've watched businesses cut their costs by 50% with smart automation. 
                And I want the same results for you.
              </p>
            </div>

            {/* Why Choose Me */}
            <div className="mt-8 space-y-4">
              <h3 className="text-white font-semibold text-lg">Why Learn From Me?</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Practical, hands-on approach',
                  'Student-friendly pricing',
                  'Lifetime course access',
                  'Active community support',
                  'Regular content updates',
                  'Real-world case studies',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-300">
                    <svg className="w-5 h-5 text-[#00BFFF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('courses')}
                className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-black font-bold px-8 py-4 rounded-xl transition-all"
              >
                Explore My Courses
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
