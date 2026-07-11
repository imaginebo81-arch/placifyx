import { FadeIn } from './FadeIn';
import { BookOpen, Briefcase, Mic, Users, PieChart, Headphones } from 'lucide-react';
import { Eyebrow, SectionHeading, SectionSub } from './ui';

export function TrackSection() {
  return (
    <>
      {/* Problem / Solution */}
      <FadeIn><section className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 text-center">
          <Eyebrow color="blue">Why Placify-X</Eyebrow>
          <SectionHeading>Degree hai. Skills hain. Phir bhi job nahi?</SectionHeading>
          <SectionSub className="mx-auto">
            You're not being rejected for lack of talent — but for lack of interview skills, a weak resume, and no access to recruiters. We fix all three in 21–30 days.
          </SectionSub>
          
          <div className="flex sm:grid sm:grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible snap-x snap-mandatory">
            
            <div className="flex-[0_0_76%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl overflow-hidden text-left hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=75&auto=format&fit=crop" alt="Training" className="h-[104px] sm:h-[160px] w-full object-cover" loading="lazy" />
              <div className="p-3.5 sm:p-6">
                <span className="inline-block text-[9.5px] sm:text-[12px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full mb-2 sm:mb-3 text-primary bg-primary-tint">
                  Step 1 · Train
                </span>
                <h3 className="text-[15px] sm:text-[20px] font-normal mb-1 sm:mb-2">Industry-designed training</h3>
                <p className="text-[12px] sm:text-[15px] text-muted leading-[1.45] sm:leading-[1.5]">Courses built for BDA, HR, Relationship Manager & Customer Operations roles — with live projects and real case studies.</p>
              </div>
            </div>

            <div className="flex-[0_0_76%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-red-500/5 border border-border rounded-xl overflow-hidden text-left hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=75&auto=format&fit=crop" alt="Interview" className="h-[104px] sm:h-[160px] w-full object-cover" loading="lazy" />
              <div className="p-3.5 sm:p-6">
                <span className="inline-block text-[9.5px] sm:text-[12px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full mb-2 sm:mb-3 text-primary bg-primary-tint">
                  Step 2 · Prepare
                </span>
                <h3 className="text-[15px] sm:text-[20px] font-normal mb-1 sm:mb-2">Interview-ready in weeks</h3>
                <p className="text-[12px] sm:text-[15px] text-muted leading-[1.45] sm:leading-[1.5]">Weekly mock interviews, HR round practice, communication training, resume & LinkedIn optimisation with expert mentors.</p>
              </div>
            </div>

            <div className="flex-[0_0_76%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-yellow-500/5 border border-border rounded-xl overflow-hidden text-left hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=75&auto=format&fit=crop" alt="Placement" className="h-[104px] sm:h-[160px] w-full object-cover" loading="lazy" />
              <div className="p-3.5 sm:p-6">
                <span className="inline-block text-[9.5px] sm:text-[12px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full mb-2 sm:mb-3 text-primary bg-primary-tint">
                  Step 3 · Place
                </span>
                <h3 className="text-[15px] sm:text-[20px] font-normal mb-1 sm:mb-2">Direct placement drives</h3>
                <p className="text-[12px] sm:text-[15px] text-muted leading-[1.45] sm:leading-[1.5]">Interview with 500+ hiring partner companies. 1000+ openings every month till you get your offer letter.</p>
              </div>
            </div>

          </div>
        </div>
      </section></FadeIn>

      {/* Career Tracks */}
      <FadeIn><section id="tracks" className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20 bg-soft">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <Eyebrow color="blue">Career Tracks</Eyebrow>
          <SectionHeading>Pick your career accelerator</SectionHeading>
          <SectionSub>Four high-demand non-tech tracks. One placement guarantee.</SectionSub>
          
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible snap-x snap-mandatory">
            
            <div className="flex-[0_0_70%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-green-500/5 border border-border rounded-xl overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=75&auto=format&fit=crop" alt="Business Development" className="h-[96px] sm:h-[150px] w-full object-cover" loading="lazy" />
                <span className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-[9px] sm:text-[11.5px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[#ffffff] bg-primary">
                  Most Popular
                </span>
              </div>
              <div className="p-3 sm:p-5 flex flex-col flex-1">
                <h3 className="text-[14.5px] sm:text-[19px] font-normal mb-1.5 sm:mb-2.5 leading-[1.25]">Business Development Associate</h3>
                <div className="text-[11.5px] sm:text-[14px] text-muted mb-1.5 sm:mb-2">Sales & growth roles at top startups · 21 days</div>
                <span className="inline-block self-start text-[11.5px] sm:text-[14px] font-extrabold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md mb-2.5 sm:mb-4 text-primary bg-primary-tint">
                  Up to ₹13 LPA
                </span>
                <a href="#pricing" className="mt-auto text-[12.5px] sm:text-[15px] font-bold text-primary hover:underline">View track →</a>
              </div>
            </div>

            <div className="flex-[0_0_70%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=700&q=75&auto=format&fit=crop" alt="HR" className="h-[96px] sm:h-[150px] w-full object-cover" loading="lazy" />
                <span className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-[9px] sm:text-[11.5px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[#ffffff] bg-primary">
                  People Roles
                </span>
              </div>
              <div className="p-3 sm:p-5 flex flex-col flex-1">
                <h3 className="text-[14.5px] sm:text-[19px] font-normal mb-1.5 sm:mb-2.5 leading-[1.25]">HR & Talent Acquisition</h3>
                <div className="text-[11.5px] sm:text-[14px] text-muted mb-1.5 sm:mb-2">Recruitment & HR operations · 21 days</div>
                <span className="inline-block self-start text-[11.5px] sm:text-[14px] font-extrabold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md mb-2.5 sm:mb-4 text-primary bg-primary-tint">
                  Up to ₹8 LPA
                </span>
                <a href="#pricing" className="mt-auto text-[12.5px] sm:text-[15px] font-bold text-primary hover:underline">View track →</a>
              </div>
            </div>

            <div className="flex-[0_0_70%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-red-500/5 border border-border rounded-xl overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=75&auto=format&fit=crop" alt="Relationship Manager" className="h-[96px] sm:h-[150px] w-full object-cover" loading="lazy" />
                <span className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-[9px] sm:text-[11.5px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[#ffffff] bg-primary">
                  Banking & Fintech
                </span>
              </div>
              <div className="p-3 sm:p-5 flex flex-col flex-1">
                <h3 className="text-[14.5px] sm:text-[19px] font-normal mb-1.5 sm:mb-2.5 leading-[1.25]">Relationship Manager</h3>
                <div className="text-[11.5px] sm:text-[14px] text-muted mb-1.5 sm:mb-2">Client-facing finance roles · 21 days</div>
                <span className="inline-block self-start text-[11.5px] sm:text-[14px] font-extrabold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md mb-2.5 sm:mb-4 text-primary bg-primary-tint">
                  Up to ₹10 LPA
                </span>
                <a href="#pricing" className="mt-auto text-[12.5px] sm:text-[15px] font-bold text-primary hover:underline">View track →</a>
              </div>
            </div>

            <div className="flex-[0_0_70%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-yellow-500/5 border border-border rounded-xl overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700&q=75&auto=format&fit=crop" alt="Customer Ops" className="h-[96px] sm:h-[150px] w-full object-cover" loading="lazy" />
                <span className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-[9px] sm:text-[11.5px] font-bold tracking-[0.8px] uppercase px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[#ffffff] bg-primary">
                  Operations
                </span>
              </div>
              <div className="p-3 sm:p-5 flex flex-col flex-1">
                <h3 className="text-[14.5px] sm:text-[19px] font-normal mb-1.5 sm:mb-2.5 leading-[1.25]">Customer Ops & CX Support</h3>
                <div className="text-[11.5px] sm:text-[14px] text-muted mb-1.5 sm:mb-2">Ops roles at leading brands · 21 days</div>
                <span className="inline-block self-start text-[11.5px] sm:text-[14px] font-extrabold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md mb-2.5 sm:mb-4 text-primary bg-primary-tint">
                  Up to ₹6 LPA
                </span>
                <a href="#pricing" className="mt-auto text-[12.5px] sm:text-[15px] font-bold text-primary hover:underline">View track →</a>
              </div>
            </div>

          </div>
          
          <p className="text-[12px] sm:text-[15px] font-semibold text-muted text-center mt-3.5 sm:mt-7">
            Eligibility: All degrees & backgrounds · <b className="text-primary">No pre-requisites ✓</b>
          </p>
        </div>
      </section></FadeIn>
    </>
  );
}
