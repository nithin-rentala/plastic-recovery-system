import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiBarChart2, FiUsers, FiGlobe, FiShield, FiTrendingUp } from 'react-icons/fi';

const Landing = () => {
  const features = [
    { icon: <FiBarChart2 className="w-6 h-6" />, title: 'Track Contributions', desc: 'Log every gram of plastic you recycle and watch your impact grow.' },
    { icon: <FiAward className="w-6 h-6" />, title: 'Earn Rewards', desc: 'Gain points, unlock badges, and climb tiers from Bronze to Platinum.' },
    { icon: <FiUsers className="w-6 h-6" />, title: 'Compete & Collaborate', desc: 'Join the leaderboard and compete with eco-warriors worldwide.' },
    { icon: <FiGlobe className="w-6 h-6" />, title: 'Environmental Impact', desc: 'See real-time metrics: CO₂ saved, water conserved, and more.' },
    { icon: <FiShield className="w-6 h-6" />, title: 'Verified System', desc: 'Admin-verified contributions ensure transparency and trust.' },
    { icon: <FiTrendingUp className="w-6 h-6" />, title: 'Analytics Dashboard', desc: 'Beautiful charts and insights into your recycling journey.' },
  ];

  const stats = [
    { value: '10K+', label: 'Kg Plastic Recovered' },
    { value: '500+', label: 'Active Contributors' },
    { value: '15K', label: 'Kg CO₂ Saved' },
    { value: '50+', label: 'Cities Covered' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-hero overflow-hidden">
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float delay-300" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6 animate-fade-in-up">
              🌍 Making the planet greener, one bottle at a time
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight animate-fade-in-up delay-100">
              Recycle Plastic.
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent"> Earn Rewards.</span>
              <br />Save the Planet.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto animate-fade-in-up delay-200">
              EcoTrade turns your plastic waste into points, badges, and real impact.
              Join thousands of eco-warriors building a sustainable future.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
              <Link
                to="/signup"
                className="group flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-emerald-500/25"
              >
                Start Contributing
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-3.5 rounded-xl border border-white/10 text-slate-300 font-medium text-lg hover:bg-white/5 hover:text-white transition-all"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-12 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-xl p-5 text-center hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Everything you need to make an <span className="text-emerald-400">impact</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              A complete platform for tracking, rewarding, and amplifying your plastic recycling efforts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 hover-lift group cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to make a difference?
              </h2>
              <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                Join EcoTrade today and turn your recycling efforts into measurable environmental impact.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-emerald-500/25 animate-pulse-glow"
              >
                Get Started Free
                <FiArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
