import { FadeIn } from './FadeIn';
import { Phone } from 'lucide-react';

export function Footer() {
  return (
    <>
      <FadeIn><footer className="bg-base border-t border-border pt-8 pb-6 sm:pt-14 sm:pb-8">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-5.5 sm:gap-10 mb-5.5 sm:mb-10">
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="text-[19px] sm:text-[24px] font-black text-ink tracking-[-0.5px] no-underline">
                Placify-<span className="text-primary">X</span>
              </a>
              <p className="text-[12px] sm:text-[15px] text-muted mt-2 sm:mt-3 max-w-[300px]">
                India's first AI-powered placement guarantee program for non-tech job seekers. Learn skills. Crack interviews. Get placed.
              </p>
            </div>
            
            <div>
              <h4 className="text-[10.5px] sm:text-[14px] font-normal uppercase tracking-[1px] text-muted mb-2 sm:mb-4">Career Tracks</h4>
              <ul className="space-y-1.5 sm:space-y-2.5">
                <li><a href="#tracks" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">Business Development</a></li>
                <li><a href="#tracks" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">HR & Talent Acquisition</a></li>
                <li><a href="#tracks" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">Relationship Manager</a></li>
                <li><a href="#tracks" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">Customer Ops & CX</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[10.5px] sm:text-[14px] font-normal uppercase tracking-[1px] text-muted mb-2 sm:mb-4">Program</h4>
              <ul className="space-y-1.5 sm:space-y-2.5">
                <li><a href="#how" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">How It Works</a></li>
                <li><a href="#pricing" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">Pricing</a></li>
                <li><a href="#stories" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">Success Stories</a></li>
                <li><a href="#faq" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[10.5px] sm:text-[14px] font-normal uppercase tracking-[1px] text-muted mb-2 sm:mb-4">Contact</h4>
              <ul className="space-y-1.5 sm:space-y-2.5">
                <li><a href="tel:+918929714950" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">+91 89297 14950</a></li>
                <li><a href="https://wa.me/918929714950" className="text-[12.5px] sm:text-[15px] text-ink hover:text-primary">WhatsApp Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 text-[11px] sm:text-[14px] text-muted">
            <div>© 2026 Placify-X. All rights reserved.</div>
            <div>The Career Accelerator — Learn Skills. Crack Interviews. Get Placed.</div>
          </div>
        </div>
      </footer></FadeIn>

      {/* Sticky Bottom Bar (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-base border-t border-border p-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] flex gap-2.5 shadow-[0_-6px_20px_rgba(0,37,93,0.08)]">
        <a href="tel:+918929714950" className="flex-none flex items-center justify-center p-3 rounded-lg border-[1.5px] border-primary text-primary active:bg-primary-tint" aria-label="Call Placify-X">
          <Phone className="w-5 h-5" />
        </a>
        <a href="https://wa.me/918929714950?text=Hi%2C%20I%20want%20to%20enroll%20in%20Placify-X" className="flex-1 flex items-center justify-center p-3 rounded-lg bg-primary text-white dark:text-[#0A1128] text-[14.5px] font-bold active:bg-primary-hover">
          Enroll Now — ₹6,999 →
        </a>
      </div>
      <div className="md:hidden h-[70px]"></div> {/* Spacer for bottom bar */}
    </>
  );
}
