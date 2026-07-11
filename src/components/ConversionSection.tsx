import { FadeIn } from './FadeIn';
import { Handshake, Linkedin, Mic, FolderOpen, Palette, UserCheck, BarChart, Building } from 'lucide-react';
import { Button, Eyebrow, SectionHeading, SectionSub } from './ui';

export function ConversionSection() {
  return (
    <>
      {/* Testimonials */}
      <FadeIn><section id="stories" className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20 bg-soft">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <Eyebrow color="blue">Success Stories</Eyebrow>
          <SectionHeading>400+ careers transformed. Yours next.</SectionHeading>
          <SectionSub>Real students. Real offer letters.</SectionSub>
          
          <div className="flex sm:grid sm:grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible snap-x snap-mandatory">
            
            <div className="flex-[0_0_82%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl p-4 sm:p-7 flex flex-col hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="text-[#F2A900] text-[12px] sm:text-[16px] tracking-[1px] sm:tracking-[2px] mb-2 sm:mb-3.5">★★★★★</div>
              <blockquote className="text-[13px] sm:text-[16px] leading-[1.5] sm:leading-[1.55] mb-3 sm:mb-5.5 flex-1 italic text-ink">
                "From zero interview calls to an offer letter in 28 days. Placify-X ke mock interviews ne sab badal diya."
              </blockquote>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Tanmay" className="w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] rounded-full object-cover shrink-0" loading="lazy" />
                <div>
                  <b className="block text-[13px] sm:text-[15px] text-ink">Tanmay</b>
                  <span className="block text-[11px] sm:text-[13px] text-muted">Talent Acquisition Associate</span>
                  <span className="inline-block mt-0.5 text-[9.5px] sm:text-[11.5px] font-bold text-primary bg-primary-tint px-2 py-0.5 rounded-full">Placed @ Alight</span>
                </div>
              </div>
            </div>

            <div className="flex-[0_0_82%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-red-500/5 border border-border rounded-xl p-4 sm:p-7 flex flex-col hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="text-[#F2A900] text-[12px] sm:text-[16px] tracking-[1px] sm:tracking-[2px] mb-2 sm:mb-3.5">★★★★★</div>
              <blockquote className="text-[13px] sm:text-[16px] leading-[1.5] sm:leading-[1.55] mb-3 sm:mb-5.5 flex-1 italic text-ink">
                "The mentors don't just teach — they prepare you for the real HR round pressure. That made all the difference."
              </blockquote>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Shivalika" className="w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] rounded-full object-cover shrink-0" loading="lazy" />
                <div>
                  <b className="block text-[13px] sm:text-[15px] text-ink">Shivalika</b>
                  <span className="block text-[11px] sm:text-[13px] text-muted">Relationship Manager</span>
                  <span className="inline-block mt-0.5 text-[9.5px] sm:text-[11.5px] font-bold text-primary bg-primary-tint px-2 py-0.5 rounded-full">Placed @ Sunstone</span>
                </div>
              </div>
            </div>

            <div className="flex-[0_0_82%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-yellow-500/5 border border-border rounded-xl p-4 sm:p-7 flex flex-col hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="text-[#F2A900] text-[12px] sm:text-[16px] tracking-[1px] sm:tracking-[2px] mb-2 sm:mb-3.5">★★★★★</div>
              <blockquote className="text-[13px] sm:text-[16px] leading-[1.5] sm:leading-[1.55] mb-3 sm:mb-5.5 flex-1 italic text-ink">
                "Best ₹6,999 I ever invested in myself. Placed as a BDA within a month of joining."
              </blockquote>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Purvi" className="w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] rounded-full object-cover shrink-0" loading="lazy" />
                <div>
                  <b className="block text-[13px] sm:text-[15px] text-ink">Purvi</b>
                  <span className="block text-[11px] sm:text-[13px] text-muted">Business Development Associate</span>
                  <span className="inline-block mt-0.5 text-[9.5px] sm:text-[11.5px] font-bold text-primary bg-primary-tint px-2 py-0.5 rounded-full">Placed @ Fitelo</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section></FadeIn>

      {/* Pricing */}
      <FadeIn><section id="pricing" className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <div className="text-center">
            <Eyebrow color="blue">Pricing</Eyebrow>
            <SectionHeading>Invest ₹6,999. Earn in lakhs.</SectionHeading>
            <SectionSub className="mx-auto">Two simple plans. Same complete program. Same guarantee.</SectionSub>
          </div>
          
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-5.5 sm:gap-6 justify-center md:max-w-[900px] mx-auto">
            
            <div className="bg-gradient-to-br from-card to-green-500/5 border-2 border-primary rounded-xl p-5.5 sm:p-9 relative flex flex-col shadow-xl">
              <div className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 bg-primary text-[#ffffff] dark:text-[#0A1128] text-[10px] sm:text-[12px] font-bold tracking-[1px] uppercase px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full whitespace-nowrap">
                ⭐ Most Popular
              </div>
              <h3 className="text-[15.5px] sm:text-[20px] font-normal mb-2 sm:mb-3.5">One-Time Payment</h3>
              <div className="text-[29px] sm:text-[44px] font-black tracking-[-1px] text-ink">
                ₹6,999 <span className="text-[13.5px] sm:text-[20px] font-semibold text-muted line-through ml-1.5 sm:ml-2">₹10,000</span>
              </div>
              <div className="text-[11.5px] sm:text-[14px] text-muted my-1 sm:my-1.5 mb-3 sm:mb-5.5">One payment. Nothing else, ever.</div>
              
              <ul className="mb-4 sm:mb-7 space-y-1.5 sm:space-y-3.5">
                {['Full 21-day job-ready training', 'Unlimited mock interviews', 'Resume + LinkedIn optimisation', 'Guaranteed placement drives', 'Lifetime placement support'].map((item, i) => (
                  <li key={i} className="text-[12.5px] sm:text-[15px] flex items-center text-ink gap-2.5">
                    <span className="text-primary font-black">✓</span> {item}
                  </li>
                ))}
              </ul>
              
              <Button href="https://wa.me/918929714950?text=Hi%2C%20I%20want%20to%20enroll%20in%20Placify-X%20(One-Time%20Plan)" className="mt-auto w-full">Enroll Now</Button>
            </div>

            <div className="bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl p-5.5 sm:p-9 relative flex flex-col">
              <div className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 bg-primary text-[#ffffff] dark:text-[#0A1128] text-[10px] sm:text-[12px] font-bold tracking-[1px] uppercase px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full whitespace-nowrap">
                💚 Zero-Risk Start
              </div>
              <h3 className="text-[15.5px] sm:text-[20px] font-normal mb-2 sm:mb-3.5">Pay After Placement</h3>
              <div className="text-[29px] sm:text-[44px] font-black tracking-[-1px] text-ink">
                ₹2,999 <span className="text-[13.5px] sm:text-[20px] font-semibold text-muted ml-1.5 sm:ml-2">now</span>
              </div>
              <div className="text-[11.5px] sm:text-[14px] text-muted my-1 sm:my-1.5 mb-3 sm:mb-5.5">+ ₹8,000 only after you receive your offer letter</div>
              
              <ul className="mb-4 sm:mb-7 space-y-1.5 sm:space-y-3.5">
                {['Same complete 21-day program', 'Same mocks, mentors & drives', 'Pay the balance only when YOU get placed', 'Zero risk to start'].map((item, i) => (
                  <li key={i} className="text-[12.5px] sm:text-[15px] flex items-center text-ink gap-2.5">
                    <span className="text-primary font-black">✓</span> {item}
                  </li>
                ))}
              </ul>
              
              <Button href="https://wa.me/918929714950?text=Hi%2C%20I%20want%20to%20reserve%20my%20seat%20in%20Placify-X%20(Pay%20After%20Placement)" variant="outline" className="mt-auto w-full">Reserve My Seat</Button>
            </div>
          </div>
          
          <div className="max-w-[904px] mx-auto mt-4.5 sm:mt-8 bg-primary-tint border border-primary/20 rounded-lg p-3 sm:p-5 text-center text-[12.5px] sm:text-[16px] font-semibold text-primary">
            🛡️ <b className="text-ink">Get Placed or Get Refunded.</b> No placement = 100% money back. That's our guarantee, in writing.
          </div>
        </div>
      </section></FadeIn>

      {/* Features */}
      <FadeIn><section className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20 bg-soft">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <Eyebrow color="blue">Everything Included</Eyebrow>
          <SectionHeading>Everything you need to get hired</SectionHeading>
          <SectionSub>Included in every plan. No hidden add-ons.</SectionSub>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-5">
            {[
              { icon: Handshake, text: "Lifetime Placement Support", color: "blue" },
              { icon: Linkedin, text: "LinkedIn Optimisation", color: "red" },
              { icon: Mic, text: "Mock Interview Prep", color: "yellow" },
              { icon: FolderOpen, text: "Exclusive Job Portal", color: "green" },
              { icon: Palette, text: "Portfolio & Resume Building", color: "blue" },
              { icon: UserCheck, text: "1-on-1 Career Mentorship", color: "red" },
              { icon: BarChart, text: "1000+ Openings / Month", color: "yellow" },
              { icon: Building, text: "250+ Placement Drives", color: "green" }
            ].map((feat, i) => {
              const bgColors = {
                blue: "bg-primary-tint text-primary",
                red: "bg-red-100 text-red-600",
                yellow: "bg-yellow-100 text-yellow-600",
                green: "bg-green-100 text-green-600",
              };
              const gradientColors = {
                blue: "to-blue-500/5",
                red: "to-red-500/5",
                yellow: "to-yellow-500/5",
                green: "to-green-500/5",
              };
              const Icon = feat.icon;
              return (
                <div key={i} className={`bg-gradient-to-br from-card ${gradientColors[feat.color as keyof typeof gradientColors]} border border-border rounded-lg sm:rounded-xl p-3 sm:p-5.5 text-[11.5px] sm:text-[15px] font-bold flex items-center gap-2 sm:gap-3.5 leading-[1.3] sm:leading-tight hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-0.5 transition-all text-ink`}>
                  <div className={`shrink-0 w-8 h-8 sm:w-[42px] sm:h-[42px] rounded-lg flex items-center justify-center ${bgColors[feat.color as keyof typeof bgColors]}`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  {feat.text}
                </div>
              );
            })}
          </div>
        </div>
      </section></FadeIn>

      {/* FAQ */}
      <FadeIn><section id="faq" className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <div className="text-center">
            <Eyebrow color="blue">FAQ</Eyebrow>
            <SectionHeading>Frequently asked questions</SectionHeading>
            <SectionSub className="mx-auto">Straight answers. No fine print surprises.</SectionSub>
          </div>
          
          <div className="max-w-[760px] mx-auto space-y-2 sm:space-y-3.5">
            {[
              { q: "Kya sach mein placement guarantee hai?", a: "Yes. Get placed or get 100% refund — it's written into your enrollment agreement. No placement means your money back.", color: "blue" },
              { q: "Main non-tech background se hoon, kya main eligible hoon?", a: "Bilkul. All degrees and all backgrounds are eligible. There are zero pre-requisites — the program is built specifically for non-tech careers.", color: "red" },
              { q: "Program kitne din ka hai?", a: "21 days of training followed by placement drives. Most students receive their offer letter within 30 days of joining.", color: "yellow" },
              { q: "Kaunsi companies mein placement hoti hai?", a: "500+ hiring partners including Amazon, Deloitte, Razorpay, Flipkart, Swiggy, PhonePe, Paytm and more — with 1000+ openings every month and 250+ placement drives conducted.", color: "green" },
              { q: "Kya working professionals bhi join kar sakte hain?", a: "Yes. Working professionals and career switchers get a minimum 60% salary hike promise. Experienced candidates can land packages up to ₹13 LPA.", color: "blue" },
              { q: "Fee structure kya hai?", a: "Two options: ₹6,999 one-time payment (discounted from ₹10,000), or Pay After Placement — ₹2,999 registration now and ₹8,000 only after you receive your offer letter.", color: "red" }
            ].map((faq, i) => {
              const gradientColors = {
                blue: "to-blue-500/5",
                red: "to-red-500/5",
                yellow: "to-yellow-500/5",
                green: "to-green-500/5",
              };
              return (
              <details key={i} className={`group border border-border rounded-lg bg-gradient-to-br from-card ${gradientColors[faq.color as keyof typeof gradientColors]} overflow-hidden open:border-primary transition-all`}>
                <summary className="list-none cursor-pointer p-3.5 px-4 sm:p-5 sm:px-6 text-[13.5px] sm:text-[17px] font-bold flex justify-between items-center gap-4 select-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-[19px] sm:text-[24px] font-black text-primary shrink-0 leading-none group-open:hidden">+</span>
                  <span className="text-[19px] sm:text-[24px] font-black text-primary shrink-0 leading-none hidden group-open:block">–</span>
                </summary>
                <p className="px-4 pb-3 sm:px-6 sm:pb-5 text-[12.5px] sm:text-[15.5px] text-muted leading-[1.55] sm:leading-[1.6]">
                  {faq.a}
                </p>
              </details>
              );
            })}
          </div>
        </div>
      </section></FadeIn>

      {/* Final CTA */}
      <FadeIn><section className="py-9 sm:py-20 text-center bg-gradient-to-b from-[rgba(0,29,74,0.93)] to-[rgba(0,37,93,0.95)] relative" style={{ backgroundImage: "linear-gradient(rgba(0,29,74,0.93), rgba(0,37,93,0.95)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=70&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 relative z-10">
          <h2 className="text-[20px] sm:text-[36px] font-normal leading-[1.15] tracking-[-0.5px] mb-1.5 sm:mb-3 text-[#ffffff]">Your offer letter is 30 days away.</h2>
          <p className="text-[13px] sm:text-[18px] text-[#C4D3EC] max-w-[560px] mx-auto mb-4.5 sm:mb-9">Seats are limited per batch. Talk to our counsellor today — you might even qualify for a scholarship.</p>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center">
            <Button href="tel:+918929714950" variant="white" className="w-full sm:w-auto">📞 Book Free Counselling Call</Button>
            <Button href="https://wa.me/918929714950?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Placify-X" variant="green" className="w-full sm:w-auto">💬 WhatsApp Us Now</Button>
          </div>
          
          <div className="mt-4.5 sm:mt-9 text-[11.5px] sm:text-[15px] text-[#C4D3EC]">
            <b className="text-[#ffffff]">Aakash Pradhan</b> — Head of Placements & Admissions · <a href="tel:+918929714950" className="text-[#FFD166] font-bold hover:underline">+91 89297 14950</a>
          </div>
        </div>
      </section></FadeIn>
    </>
  );
}
