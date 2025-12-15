'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: '👤',
      title: 'Face ID Privacy',
      description: 'AI-powered face detection that keeps you in control. Only you decide who sees what.',
      color: '#EFA9B6',
      glow: 'rgba(239, 169, 182, 0.3)'
    },
    {
      icon: '🧠',
      title: 'Intelligent Sharing',
      description: 'Smart algorithms understand context. Share memories with the right people, automatically.',
      color: '#4AF2EA',
      glow: 'rgba(74, 242, 234, 0.3)'
    },
    {
      icon: '🔒',
      title: 'Vault-Grade Security',
      description: 'Military-grade encryption. Your moments stay yours until you decide otherwise.',
      color: '#F3E68F',
      glow: 'rgba(243, 230, 143, 0.3)'
    },
    {
      icon: '⚡',
      title: 'Instant Processing',
      description: 'Real-time AI analysis. Upload, detect, organize—all in milliseconds.',
      color: '#4AF2EA',
      glow: 'rgba(74, 242, 234, 0.3)'
    }
  ];

  return (
    <main className="min-h-screen bg-[#0E0E0E] text-white overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: `translateY(${scrollY * 0.5}px)`
        }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0E0E0E]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F3E68F] to-[#EFA9B6] flex items-center justify-center font-bold text-black">
              P
            </div>
            <span className="text-2xl font-bold tracking-tight">Prism</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">How It Works</a>
            <a href="#security" className="text-sm text-zinc-400 hover:text-white transition-colors">Security</a>
          </div>
          <button className="px-6 py-2.5 bg-[#F3E68F] text-black font-semibold rounded-full hover:bg-[#F3E68F]/90 transition-all hover:scale-105">
            Join Waitlist
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F3E68F]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4AF2EA]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 bg-[#4AF2EA] rounded-full animate-pulse" />
            <span className="text-sm text-zinc-400">AI-Powered Photo Intelligence</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-none">
            Share Photos.
            <br />
            <span className="bg-gradient-to-r from-[#F3E68F] via-[#EFA9B6] to-[#4AF2EA] text-transparent bg-clip-text">
              Not Privacy.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            The intelligent photo platform that uses Face ID recognition to protect what matters.
            Share memories, not metadata.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="px-8 py-4 bg-[#F3E68F] text-black font-bold rounded-full hover:bg-[#F3E68F]/90 transition-all hover:scale-105 shadow-2xl shadow-[#F3E68F]/30">
              Download for iOS
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
              Watch Demo
            </button>
          </div>

          {/* 3D Mockup */}
          <div className="relative mx-auto max-w-4xl" style={{ transform: `translateY(${scrollY * -0.1}px)` }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F3E68F]/30 via-transparent to-transparent blur-3xl" />

              {/* Phone Mockup */}
              <div className="relative mx-auto w-80 h-[640px] bg-[#121212] rounded-[3rem] border-4 border-white/20 shadow-2xl overflow-hidden">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-10" />

                {/* Screen Content */}
                <div className="absolute inset-0 p-6 pt-12">
                  <div className="grid grid-cols-2 gap-3 h-full">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#F3E68F]/20 to-[#EFA9B6]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {i === 2 && (
                          <div className="absolute top-2 right-2">
                            <div className="w-8 h-8 rounded-full bg-[#EFA9B6]/90 backdrop-blur-sm flex items-center justify-center text-xs">
                              👤
                            </div>
                          </div>
                        )}
                        {i === 4 && (
                          <div className="absolute top-2 right-2">
                            <div className="w-8 h-8 rounded-full bg-[#4AF2EA]/90 backdrop-blur-sm flex items-center justify-center text-xs">
                              🔒
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating UI Elements */}
            <div className="absolute top-20 -left-12 bg-[#121212] border border-[#EFA9B6]/30 rounded-2xl p-4 backdrop-blur-xl shadow-2xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EFA9B6]/20 flex items-center justify-center">
                  <span className="text-xl">👤</span>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Face Detected</p>
                  <p className="text-sm font-semibold">3 people</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-20 -right-12 bg-[#121212] border border-[#4AF2EA]/30 rounded-2xl p-4 backdrop-blur-xl shadow-2xl animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4AF2EA]/20 flex items-center justify-center">
                  <span className="text-xl">⚡</span>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Processing</p>
                  <p className="text-sm font-semibold">0.3s</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Intelligence Meets
              <span className="text-[#F3E68F]"> Privacy</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Cutting-edge AI technology designed for the privacy-conscious generation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                className="relative group"
              >
                <div className="relative bg-[#121212] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-300 h-full">
                  {/* Glow on hover */}
                  {hoveredFeature === index && (
                    <div
                      className="absolute inset-0 rounded-3xl blur-2xl opacity-50 -z-10"
                      style={{ backgroundColor: feature.glow }}
                    />
                  )}

                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    {feature.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.description}</p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold" style={{ color: feature.color }}>
                    Learn more
                    <span className="transition-transform group-hover:translate-x-2">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-32 px-6 bg-[#121212]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Three Steps to
              <span className="text-[#4AF2EA]"> Total Control</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Upload', desc: 'Drop your photos. Our AI scans every face in milliseconds.', color: '#F3E68F' },
              { step: '02', title: 'Detect', desc: 'Face ID technology identifies everyone. You approve the tags.', color: '#EFA9B6' },
              { step: '03', title: 'Share', desc: 'Set permissions per person. Share with confidence.', color: '#4AF2EA' }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-8xl font-bold text-white/5 mb-4">{item.step}</div>
                <h3 className="text-3xl font-bold mb-4" style={{ color: item.color }}>{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4AF2EA]/10 border border-[#4AF2EA]/30 rounded-full mb-8">
            <span className="text-sm font-semibold text-[#4AF2EA]">🔒 End-to-End Encrypted</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Your Data. Your Rules.
          </h2>

          <p className="text-xl text-zinc-400 mb-12 max-w-3xl mx-auto">
            We can&apos;t see your photos. We don&apos;t sell your data. We don&apos;t train AI on your memories.
            Zero-knowledge architecture means absolute privacy.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              { label: 'Encryption', value: 'AES-256' },
              { label: 'Data Retention', value: '0 Days' },
              { label: 'Third-Party Access', value: 'Never' }
            ].map((stat, i) => (
              <div key={i} className="bg-[#121212] border border-white/10 rounded-2xl p-6">
                <p className="text-sm text-zinc-400 mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-[#4AF2EA]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-[#F3E68F]/10 via-[#EFA9B6]/10 to-transparent blur-3xl" />

          <div className="relative">
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              Ready to Take
              <br />
              <span className="text-[#F3E68F]">Control?</span>
            </h2>

            <p className="text-xl text-zinc-400 mb-12">
              Join 50,000+ users protecting their memories with Prism.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-5 bg-[#F3E68F] text-black text-lg font-bold rounded-full hover:bg-[#F3E68F]/90 transition-all hover:scale-105 shadow-2xl shadow-[#F3E68F]/30">
                Get Early Access
              </button>
              <button className="px-10 py-5 bg-white/5 border border-white/10 text-lg font-semibold rounded-full hover:bg-white/10 transition-all">
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F3E68F] to-[#EFA9B6] flex items-center justify-center font-bold text-black text-sm">
              P
            </div>
            <span className="font-bold">Prism</span>
          </div>

          <div className="flex items-center gap-8 text-sm text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-sm text-zinc-400">© 2025 Prism. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
