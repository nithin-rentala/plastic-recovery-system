import { FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md gradient-primary flex items-center justify-center text-white font-bold text-sm">
              E
            </div>
            <span className="font-semibold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              EcoTrade
            </span>
          </div>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Made with <FiHeart className="text-red-400 w-3.5 h-3.5" /> for the planet © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
