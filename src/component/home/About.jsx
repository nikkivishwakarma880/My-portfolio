import React from 'react';
import { 
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarker,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaCode,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaCloud,
  FaLaptopCode,
  FaRocket,
  FaAward,
  FaUsers,
  FaBriefcase,
  FaArrowRight
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiExpress, SiTypescript } from 'react-icons/si';
// import { FaGithub } from "react-icons/fa";

const About = () => {
  const techStack = [
    { name: 'React', icon: FaReact, color: 'text-sky-400' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'text-white' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-400' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-teal-400' },
    { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
    { name: 'Express', icon: SiExpress, color: 'text-gray-400' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-400' },
    { name: 'GitHub', icon: FaGithub, color: 'text-white' }
  ];

  const achievements = [
    { icon: FaAward, value: '5+', label: 'Years Experience' },
    { icon: FaUsers, value: '30+', label: 'Happy Clients' },
    { icon: FaCode, value: '50+', label: 'Projects Done' },
    { icon: FaRocket, value: '98%', label: 'Satisfaction Rate' }
  ];

  const contactInfo = [
    { icon: FaUser, label: 'Name', value: 'Nikki Vishwakarma' },
    { icon: FaEnvelope, label: 'Email', value: 'nikkivishwakarma880@gmail.com' },
    { icon: FaPhone, label: 'Phone', value: '+91 8400654671' },
    { icon: FaMapMarker, label: 'Location', value: 'Lucknow, india' }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-sky-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-3xl"></div>
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500/10 border border-sky-400/20 rounded-full text-sky-400 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
            </span>
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="text-white">Know</span>
            <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent"> About Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column - Bio & Description */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-gradient-to-br from-slate-700/30 to-slate-800/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 p-1">
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-3xl">
                    👩‍💻
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Nikki Vishwakarma</h3>
                  <p className="text-sky-400 font-medium">MERN stack Developer</p>
                </div>
              </div>
              
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  I'm a passionate Full Stack Developer with 5+ years of experience in building 
                  modern web applications. I love creating beautiful, responsive, and user-friendly 
                  digital experiences that make a difference.
                </p>
                <p>
                  My journey in tech started with a curiosity for how things work, and it has 
                  evolved into a career where I get to solve problems and bring ideas to life 
                  through code.
                </p>
                <p className="text-white/80 font-medium">
                  🎯 Currently working with: React, Next.js, TypeScript, and Tailwind CSS
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-4 gap-3">
              {achievements.map((item) => (
                <div 
                  key={item.label}
                  className="bg-white/5 rounded-xl p-3 text-center border border-white/5 hover:border-sky-400/20 hover:bg-white/10 transition-all duration-300 group"
                >
                  <item.icon className="text-sky-400 text-xl mx-auto mb-1 group-hover:scale-110 transition-transform" />
                  <p className="text-white font-bold text-sm">{item.value}</p>
                  <p className="text-gray-400 text-[10px]">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: FaGithub, href: '#', label: 'GitHub', color: 'hover:text-white' },
                { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: 'hover:text-sky-400' },
                { icon: FaTwitter, href: '#', label: 'Twitter', color: 'hover:text-sky-400' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-3 bg-white/5 rounded-xl text-gray-400 hover:bg-white/10 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Contact & Tech */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-gradient-to-br from-slate-700/30 to-slate-800/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <FaEnvelope className="text-sky-400" />
                Contact Details
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-4 group">
                    <div className="p-2 bg-sky-500/10 rounded-lg group-hover:bg-sky-500/20 transition-colors">
                      <item.icon className="text-sky-400 text-sm" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">{item.label}</p>
                      <p className="text-white text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-gradient-to-br from-slate-700/30 to-slate-800/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <FaLaptopCode className="text-sky-400" />
                Tech Stack
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {techStack.map((tech) => (
                  <div 
                    key={tech.name}
                    className="group p-3 bg-white/5 rounded-xl border border-white/5 hover:border-sky-400/20 hover:bg-white/10 transition-all duration-300 text-center"
                  >
                    <tech.icon className={`${tech.color} text-2xl mx-auto mb-1 group-hover:scale-110 transition-transform`} />
                    <p className="text-gray-400 text-[10px]">{tech.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full group relative px-6 py-3.5 bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-xl font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:scale-[1.02]">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Let's Connect
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;