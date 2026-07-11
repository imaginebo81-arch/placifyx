import { FadeIn } from './FadeIn';
import { CheckCircle, DollarSign, TrendingUp, Users } from 'lucide-react';
import { Button, Eyebrow } from './ui';

export function HeroSection() {
  return (
    <>
      <FadeIn><section className="py-6 pb-12 sm:pt-20 sm:pb-24 bg-gradient-to-b from-soft to-base overflow-hidden">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 items-center">
          
          <div>
            <Eyebrow color="blue">🇮🇳 India's First AI-Powered Placement Guarantee Program</Eyebrow>
            <h1 className="text-[26px] sm:text-[40px] lg:text-[52px] font-normal leading-[1.18] sm:leading-[1.12] tracking-[-0.5px] sm:tracking-[-1px]">
              Get placed in 30 days. Or get your money back.
            </h1>
            <p className="text-[13.5px] sm:text-[19px] text-muted my-3 sm:mt-5 sm:mb-8 max-w-[520px]">
              Job-ready training for high-growth non-tech careers — Business Development, HR, Relationship Manager & Customer Operations. All degrees. All backgrounds. Zero pre-requisites.
            </p>
            
            <div className="flex flex-row gap-2 sm:gap-4 flex-wrap">
              <Button href="#pricing" className="flex-1 sm:flex-none">Book Free Counselling</Button>
              <Button href="#tracks" variant="outline" className="flex-1 sm:flex-none">Explore Tracks</Button>
            </div>
            
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-3 gap-y-2.5 sm:gap-x-7 sm:gap-y-3 mt-6 pt-5 sm:mt-9 sm:pt-7 border-t border-border">
              <div className="text-[14px] sm:text-[16px] font-extrabold text-primary flex flex-col">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> 100% Guarantee
                </span>
                <span className="text-[11px] sm:text-[13px] font-semibold text-muted mt-0.5 sm:mt-1">Placed or refunded</span>
              </div>
              <div className="text-[14px] sm:text-[16px] font-extrabold text-primary flex flex-col">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4" /> ₹6 LPA+
                </span>
                <span className="text-[11px] sm:text-[13px] font-semibold text-muted mt-0.5 sm:mt-1">Average package</span>
              </div>
              <div className="text-[14px] sm:text-[16px] font-extrabold text-primary flex flex-col">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> ₹13 LPA
                </span>
                <span className="text-[11px] sm:text-[13px] font-semibold text-muted mt-0.5 sm:mt-1">Highest package</span>
              </div>
              <div className="text-[14px] sm:text-[16px] font-extrabold text-primary flex flex-col">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> 400+
                </span>
                <span className="text-[11px] sm:text-[13px] font-semibold text-muted mt-0.5 sm:mt-1">Students placed</span>
              </div>
            </div>
          </div>

          <div className="relative mt-6 lg:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=75&auto=format&fit=crop" 
              alt="Young professionals preparing for their careers together" 
              className="w-[90%] mx-auto h-[300px] sm:h-[400px] lg:h-[480px] object-cover shadow-xl transition-all duration-500 hover:scale-[1.02]"
              style={{ borderRadius: '58% 42% 44% 56% / 52% 38% 62% 48%' }}
            />
            
            {/* Desktop Floating Chips */}
            <div className="hidden lg:block absolute z-10 bg-card rounded-full shadow-md px-4 py-2.5 text-[14px] font-bold whitespace-nowrap -top-4 right-[8%] border-l-4 border-primary animate-float">
              🏢 500+ Hiring Partners
            </div>
            <div className="hidden lg:block absolute z-10 bg-card rounded-full shadow-md px-4 py-2.5 text-[14px] font-bold whitespace-nowrap top-[42%] -right-3.5 border-l-4 border-primary animate-float-delayed">
              ⏱️ Job-ready in 21 days
            </div>
            <div className="hidden lg:block absolute z-10 bg-card rounded-full shadow-md px-4 py-2.5 text-[14px] font-bold whitespace-nowrap bottom-[14%] -left-5 border-l-4 border-primary animate-float-slow">
              ✅ 400+ Already Placed
            </div>

            {/* Offer Card */}
            <div className="relative lg:absolute left-0 lg:-left-7 bottom-0 lg:-bottom-7 z-10 bg-card border border-border rounded-xl shadow-xl p-3.5 sm:p-5 lg:p-6 lg:max-w-[300px] -mt-12 mx-auto w-[86%] lg:w-auto lg:m-0 animate-float">
              <div className="text-[9.5px] lg:text-[11px] font-bold tracking-[1.5px] text-primary uppercase">Offer Letter</div>
              <div className="text-[15.5px] lg:text-[19px] font-black mt-1.5 lg:mt-2 mb-0.5 lg:mb-0.5">Priya Sharma</div>
              <div className="text-[12px] lg:text-[14px] text-muted mb-2.5 lg:mb-3.5">Business Development Associate</div>
              <div className="flex justify-between items-center gap-3 bg-primary-tint rounded-md p-2 lg:p-3">
                <span className="text-[10.5px] lg:text-[12.5px] text-muted font-semibold">Annual Package</span>
                <b className="text-[16px] lg:text-[21px] text-primary font-black whitespace-nowrap">₹7.2 LPA</b>
              </div>
              <div className="mt-2.5 lg:mt-3 text-[11px] lg:text-[13px] font-bold text-primary flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary block"></span> Placed in 28 days via Placify-X
              </div>
            </div>
          </div>
          
        </div>
      </section></FadeIn>

      {/* Partners Strip */}
      <div className="py-5 sm:py-9 border-y border-border bg-card overflow-hidden">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <p className="text-center text-[10.5px] sm:text-[14px] font-bold text-muted tracking-[1px] uppercase mb-3 sm:mb-5">Our alumni work at</p>
          
          <div className="relative flex overflow-x-hidden group">
            <div className="animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap flex items-center min-w-full">
              {[
                { name: 'Amazon', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
                { name: 'Deloitte', url: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg' },
                { name: 'Google', url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
                { name: 'Microsoft', url: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
                { name: 'Uber', url: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.svg' },
                { name: 'Meta', url: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
                { name: 'Razorpay', url: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg' },
                // Duplicate for seamless loop
                { name: 'Amazon', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
                { name: 'Deloitte', url: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg' },
                { name: 'Google', url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
                { name: 'Microsoft', url: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
                { name: 'Uber', url: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.svg' },
                { name: 'Meta', url: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
                { name: 'Razorpay', url: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg' },
              ].map((brand, i) => (
                <div key={i} className="mx-6 sm:mx-10 shrink-0 opacity-70 hover:opacity-100 transition-opacity dark:brightness-0 dark:invert dark:hover:brightness-0 dark:hover:invert">
                  <img src={brand.url} alt={brand.name} className="h-5 sm:h-7 object-contain" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
