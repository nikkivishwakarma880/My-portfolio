import React from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope,
  FaDownload,
  FaCode,
  FaRocket
} from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 py-12 lg:py-20">
          
          {/* Left Side - Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 lg:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500/10 border border-sky-400/20 rounded-full text-sky-400 text-sm font-medium animate-pulse">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
              </span>
              Available for freelance work
            </div>

            {/* Greeting */}
            <div className="space-y-2">
              <p className="text-sky-400 font-medium text-lg tracking-wide">👋 Hello, I'm</p>
              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-7xl font-bold">
                <span className="text-white">Nikki</span>
                <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent"> Vishwakarma</span>
              </h1>
            </div>

            {/* Title/Role */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <span className="text-gray-400 text-lg">💻</span>
              <h2 className="text-xl sm:text-2xl text-gray-300 font-medium">
                Full Stack Developer
              </h2>
              <span className="px-3 py-1 bg-sky-500/10 border border-sky-400/20 rounded-full text-sky-400 text-xs font-medium">
                Next.js
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I craft beautiful, responsive, and user-friendly web experiences. 
              Passionate about building innovative solutions that make a difference. 
              Specializing in React, Next.js, and modern web technologies.
            </p>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'].map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300 text-xs font-medium hover:border-sky-400/30 hover:bg-sky-500/10 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <button className="group relative px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-xl font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <FaRocket className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button className="group flex items-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white rounded-xl font-medium border border-white/10 hover:bg-white/20 hover:border-white/20 transition-all duration-300">
                <FaDownload className="group-hover:-translate-y-0.5 transition-transform" />
                Download CV
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 justify-center lg:justify-start pt-2">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>Follow me:</span>
              </div>
              {[
                { icon: FaGithub, href: '#', label: 'GitHub' },
                { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
                { icon: FaTwitter, href: '#', label: 'Twitter' },
                { icon: FaEnvelope, href: '#', label: 'Email' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2.5 bg-white/5 rounded-lg text-gray-400 hover:text-sky-400 hover:bg-sky-500/10 hover:scale-110 transition-all duration-300 border border-white/5 hover:border-sky-400/20"
                  aria-label={social.label}
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center lg:justify-start pt-2">
              <div>
                <p className="text-2xl font-bold text-white">3+</p>
                <p className="text-gray-400 text-sm">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">20+</p>
                <p className="text-gray-400 text-sm">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">10+</p>
                <p className="text-gray-400 text-sm">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Side - Dummy Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Decorative circles */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-sky-400/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-400/20 rounded-full blur-2xl animate-pulse delay-700"></div>
              
              {/* Image Container */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-sky-500/10 group-hover:shadow-sky-500/20 transition-all duration-500 group-hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-blue-500/20 z-10"></div>
                
                {/* Dummy SVG Image / Placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative">
                  {/* Animated code icons */}
                  <div className="absolute top-8 left-8 text-4xl opacity-20 animate-bounce">
                    <FaCode className="text-sky-400" />
                  </div>
                  <div className="absolute bottom-8 right-8 text-3xl opacity-20 animate-bounce delay-300">
                    <FaRocket className="text-blue-400" />
                  </div>
                  
                  {/* Profile Avatar Placeholder */}
                  <div className="relative z-20 text-center">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 p-1 mx-auto shadow-2xl shadow-sky-500/30">
                      <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                        <div className="text-6xl sm:text-7xl text-white/60">👩‍💻</div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="px-3 py-1 bg-sky-500/20 border border-sky-400/30 rounded-full text-sky-400 text-xs font-medium animate-pulse">
                        Available
                      </span>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute top-12 right-12 bg-gradient-to-br from-sky-400 to-blue-500 p-2 rounded-lg shadow-lg animate-float">
                    <div className="text-white text-lg">⚛️</div>
                  </div>
                  <div className="absolute bottom-16 left-8 bg-gradient-to-br from-purple-400 to-pink-400 p-2 rounded-lg shadow-lg animate-float delay-500">
                    <div className="text-white text-lg">🎨</div>
                  </div>
                  <div className="absolute top-1/3 -right-4 bg-gradient-to-br from-green-400 to-emerald-400 p-2 rounded-lg shadow-lg animate-float delay-1000">
                    <div className="text-white text-sm">🚀</div>
                  </div>
                </div>

                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent z-10"></div>
              </div>

              {/* Status badge */}
              <div className="absolute -bottom-2 -right-2 bg-slate-800 border border-white/10 rounded-xl px-4 py-2 backdrop-blur-sm shadow-lg z-20">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                  </span>
                  <span className="text-gray-300 text-xs font-medium">Open to work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-500 text-xs font-medium tracking-wider uppercase">Scroll</span>
        <div className="w-5 h-8 border-2 border-gray-500/30 rounded-full flex justify-center">
          <div className="w-1.5 h-1.5 bg-sky-400 rounded-full mt-2 animate-scrollDot"></div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes scrollDot {
          0% { transform: translateY(0px); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-scrollDot {
          animation: scrollDot 1.5s ease-in-out infinite;
        }
        .delay-300 { animation-delay: 300ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-1000 { animation-delay: 1000ms; }
      `}</style>
    </section>
  );
};

export default Hero;