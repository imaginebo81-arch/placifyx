import { useState, useEffect } from 'react';
import { Menu, Phone, X, Moon, Sun } from 'lucide-react';
import { Button } from './ui';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDark = () => setIsDark(!isDark);
  
  return (
    <header className="sticky top-0 z-50 bg-base border-b border-border">
      <div className="bg-navy text-[#ffffff] dark:text-[#0A1128] text-[11px] sm:text-[13.5px] font-semibold text-center py-1.5 px-2.5 sm:py-2 sm:px-4">
        🎉 New batch starting soon — <b className="text-[#FFD166]">Limited seats!</b> Get placed in 30 days or get refunded.
      </div>
      
      <div className="max-w-[1152px] mx-auto px-4 sm:px-6 h-14 sm:h-[72px] flex items-center justify-between">
        <a href="#" className="text-[19px] sm:text-[24px] font-black text-ink tracking-[-0.5px] flex flex-col justify-center no-underline">
          <div className="leading-none">Placify-<span className="text-primary">X</span></div>
          <small className="text-[9px] sm:text-[11px] font-semibold text-muted tracking-[0.3px] -mt-0.5 sm:-mt-1 block">The Career Accelerator</small>
        </a>
        
        <nav className="hidden lg:flex items-center gap-7 ml-3">
          <a href="#tracks" className="text-[15px] font-semibold text-ink hover:text-primary transition-colors">Career Tracks</a>
          <a href="#how" className="text-[15px] font-semibold text-ink hover:text-primary transition-colors">How It Works</a>
          <a href="#stories" className="text-[15px] font-semibold text-ink hover:text-primary transition-colors">Success Stories</a>
          <a href="#pricing" className="text-[15px] font-semibold text-ink hover:text-primary transition-colors">Pricing</a>
          <a href="#faq" className="text-[15px] font-semibold text-ink hover:text-primary transition-colors">FAQ</a>
        </nav>
        
        <div className="hidden lg:flex items-center gap-4 ml-auto">
          <button 
            onClick={toggleDark} 
            className="p-2 rounded-full hover:bg-soft text-ink transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <a href="tel:+918929714950" className="text-[14px] font-bold text-ink hover:text-primary flex items-center gap-1.5 transition-colors">
            <Phone className="w-4 h-4" /> +91 89297 14950
          </a>
          <Button href="#pricing" className="!px-4 !py-2.5 !text-[14px]">Book Free Counselling</Button>
        </div>
        
        <div className="lg:hidden flex items-center gap-2 ml-auto">
          <button 
            onClick={toggleDark} 
            className="p-2 rounded-full hover:bg-soft text-ink transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            className="p-2 -mr-2 text-ink"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="lg:hidden bg-base border-t border-soft px-5 pb-4 pt-2 shadow-lg absolute w-full">
          <a href="#tracks" onClick={() => setIsOpen(false)} className="block py-3 text-[14.5px] font-semibold text-ink border-b border-soft">Career Tracks</a>
          <a href="#how" onClick={() => setIsOpen(false)} className="block py-3 text-[14.5px] font-semibold text-ink border-b border-soft">How It Works</a>
          <a href="#stories" onClick={() => setIsOpen(false)} className="block py-3 text-[14.5px] font-semibold text-ink border-b border-soft">Success Stories</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="block py-3 text-[14.5px] font-semibold text-ink border-b border-soft">Pricing</a>
          <a href="#faq" onClick={() => setIsOpen(false)} className="block py-3 text-[14.5px] font-semibold text-ink border-b border-soft">FAQ</a>
          <a href="tel:+918929714950" className="flex items-center gap-2 py-3 text-[14.5px] font-bold text-primary">
            <Phone className="w-4 h-4" /> +91 89297 14950
          </a>
        </nav>
      )}
    </header>
  );
}
