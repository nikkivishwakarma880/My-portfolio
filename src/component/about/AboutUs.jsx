import React from 'react';
import { 
  FaRocket,
  FaCode,
  FaMobileAlt,
  FaUsers,
  FaAward,
  FaLightbulb,
  FaHandshake,
  FaHeart,
  FaArrowRight,
  FaQuoteLeft,
  FaQuoteRight,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaDatabase,
  FaCloud
} from 'react-icons/fa';

const AboutUs = () => {
  const teamMembers = [
    {
      name: 'Sara Khan',
      role: 'Founder & Lead Developer',
      image: '👩‍💻',
      bio: 'Passionate about creating innovative web solutions with 5+ years of experience',
      socials: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Ahmed Ali',
      role: 'Senior UI/UX Designer',
      image: '👨‍🎨',
      bio: 'Designing beautiful and intuitive user experiences that delight users',
      socials: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Fatima Noor',
      role: 'Backend Developer',
      image: '👩‍💼',
      bio: 'Building robust and scalable backend systems with microservices architecture',
      socials: { github: '#', linkedin: '#', twitter: '#' }
    }
  ];

  const values = [
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'We embrace creativity and push boundaries to deliver cutting-edge solutions.'
    },
    {
      icon: FaHandshake,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and open communication.'
    },
    {
      icon: FaHeart,
      title: 'Excellence',
      description: 'We strive for perfection and never compromise on quality.'
    }
  ];

  const services = [
    { icon: FaCode, title: 'Web Development', desc: 'Custom websites & web applications' },
    { icon: FaMobileAlt, title: 'Mobile Apps', desc: 'iOS & Android app development' },
    { icon: FaDatabase, title: 'Database Design', desc: 'Efficient data management solutions' },
    { icon: FaCloud, title: 'Cloud Services', desc: 'AWS, Azure & Google Cloud' }
  ];

  const stats = [
    { icon: FaUsers, value: '50+', label: 'Happy Clients' },
    { icon: FaCode, value: '150+', label: 'Projects Done' },
    { icon: FaAward, value: '25+', label: 'Awards Won' },
    { icon: FaRocket, value: '98%', label: 'Satisfaction' }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-sky-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500/10 border border-sky-400/20 rounded-full text-sky-400 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
            </span>
            About Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">We Are</span>
            <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent"> Awanya</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            A passionate team of developers and designers dedicated to creating exceptional digital experiences
          </p>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column */}
          <div className="space-y-6">
            {/* Our Story */}
            <div className="bg-gradient-to-br from-slate-700/30 to-slate-800/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-3xl">📖</span>
                Our Story
              </h3>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Founded in 2021, Awanya started with a simple vision: to make the digital world more 
                  accessible, beautiful, and functional for everyone. What began as a small team of 
                  passionate developers has grown into a creative agency that delivers exceptional 
                  digital solutions.
                </p>
                <p>
                  Today, we're proud to have worked with over 50 clients across the globe, helping them 
                  bring their ideas to life through cutting-edge technology and innovative design.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">⭐</span>
                Core Values
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {values.map((value) => (
                  <div 
                    key={value.title}
                    className="group p-5 bg-white/5 rounded-xl border border-white/5 hover:border-sky-400/20 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="inline-flex p-3 bg-sky-500/10 rounded-lg group-hover:bg-sky-500/20 transition-colors mb-4">
                      <value.icon className="text-sky-400 text-2xl" />
                    </div>
                    <h4 className="text-white font-semibold mb-2">{value.title}</h4>
                    <p className="text-gray-400 text-sm">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Vision & Mission */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-sky-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-6 border border-sky-400/20">
                <h4 className="text-white font-semibold text-lg mb-3 flex items-center gap-2">
                  <FaRocket className="text-sky-400" />
                  Our Vision
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  To be a leading force in digital innovation, creating solutions that inspire, 
                  connect, and make a positive impact on the world.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20">
                <h4 className="text-white font-semibold text-lg mb-3 flex items-center gap-2">
                  <FaLightbulb className="text-purple-400" />
                  Our Mission
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  To deliver exceptional digital solutions through innovation, collaboration, 
                  and a relentless commitment to quality.
                </p>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-3xl">💡</span>
                What We Offer
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service) => (
                  <div 
                    key={service.title}
                    className="group p-4 bg-white/5 rounded-xl border border-white/5 hover:border-sky-400/20 hover:bg-white/10 transition-all duration-300"
                  >
                    <service.icon className="text-sky-400 text-xl mb-2 group-hover:scale-110 transition-transform" />
                    <h4 className="text-white text-sm font-medium">{service.title}</h4>
                    <p className="text-gray-400 text-xs">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="bg-white/5 rounded-xl p-3 text-center border border-white/5 hover:border-sky-400/20 transition-all duration-300 group"
                >
                  <stat.icon className="text-sky-400 text-xl mx-auto mb-1 group-hover:scale-110 transition-transform" />
                  <p className="text-white text-lg font-bold">{stat.value}</p>
                  <p className="text-gray-400 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-3">
              Meet Our <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">Team</span>
            </h3>
            <p className="text-gray-400">The talented people behind our success</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div 
                key={member.name}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-sky-400/20 hover:bg-white/10 transition-all duration-300 text-center"
              >
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 p-1 mx-auto mb-4">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl">
                      {member.image}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1">
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                    </div>
                  </div>
                </div>
                <h4 className="text-white font-semibold">{member.name}</h4>
                <p className="text-sky-400 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-gray-400 text-xs mb-4">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  {Object.entries(member.socials).map(([platform, link]) => {
                    const icons = {
                      github: FaGithub,
                      linkedin: FaLinkedin,
                      twitter: FaTwitter
                    };
                    const Icon = icons[platform];
                    return (
                      <a
                        key={platform}
                        href={link}
                        className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-sky-400 hover:bg-sky-500/10 transition-all duration-300"
                      >
                        <Icon className="text-sm" />
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 p-8 bg-gradient-to-br from-sky-500/10 to-blue-500/10 rounded-2xl border border-sky-400/20 relative">
          <FaQuoteLeft className="text-sky-400/30 text-4xl absolute top-4 left-4" />
          <FaQuoteRight className="text-sky-400/30 text-4xl absolute bottom-4 right-4" />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <p className="text-white text-lg sm:text-xl font-medium mb-4">
              "Working with Awanya was an absolute pleasure. They transformed our vision into 
              a stunning reality and exceeded all our expectations."
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-sm">
                  👤
                </div>
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">John Doe</p>
                <p className="text-gray-400 text-xs">CEO, TechCorp</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 sm:p-12 bg-gradient-to-br from-sky-500/10 to-blue-500/10 rounded-3xl border border-sky-400/20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Build Something <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">Amazing</span>?
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-6">
              Let's collaborate and create digital solutions that make a difference
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button className="group relative px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-xl font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  Get in Touch
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="flex items-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white rounded-xl font-medium border border-white/10 hover:bg-white/20 hover:border-white/20 transition-all duration-300">
                <FaEnvelope className="text-sky-400" />
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;