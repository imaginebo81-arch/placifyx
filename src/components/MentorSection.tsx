import { FadeIn } from './FadeIn';
import { MonitorPlay, Mic, FileText, Briefcase, GraduationCap, RefreshCw, Compass, BookOpen, Users, FileCheck, Trophy } from 'lucide-react';
import { Eyebrow, SectionHeading, SectionSub } from './ui';

export function MentorSection() {
  return (
    <>
      {/* Mentors */}
      <FadeIn><section className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-5.5 sm:gap-14 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=75&auto=format&fit=crop" alt="Industry mentor" className="w-full h-[190px] sm:h-[340px] lg:h-[420px] object-cover rounded-xl lg:rounded-2xl shadow-xl" loading="lazy" />
            <div className="absolute -bottom-3.5 right-2 sm:bottom-[-22px] sm:right-[-16px] bg-card rounded-xl shadow-xl p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3.5">
              <div className="text-[17px] sm:text-[26px] font-black text-primary leading-none">1:1</div>
              <span className="text-[10.5px] sm:text-[13px] font-semibold text-muted leading-[1.3]">Personal mentorship<br/>with industry experts</span>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-0">
            <Eyebrow color="blue">Expert Mentorship</Eyebrow>
            <SectionHeading>Learn from mentors who've done the hiring</SectionHeading>
            <SectionSub className="!mb-3 sm:!mb-0">
              Our mentors have sat on the other side of the interview table — at startups and MNCs. They know exactly what recruiters look for.
            </SectionSub>
            
            <ul className="mt-3 sm:mt-6 space-y-2 sm:space-y-0">
              <li className="flex gap-2.5 sm:gap-3.5 items-start py-2 sm:py-3">
                <div className="shrink-0 w-8 h-8 sm:w-[38px] sm:h-[38px] rounded-lg bg-primary-tint text-primary flex items-center justify-center">
                  <MonitorPlay className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
                </div>
                <div>
                  <b className="block text-[13.5px] sm:text-[16.5px] text-ink">Live daily sessions</b>
                  <p className="text-[12px] sm:text-[14.5px] text-muted mt-0.5">Real-world case studies, role plays & hands-on assignments — not recorded lectures.</p>
                </div>
              </li>
              <li className="flex gap-2.5 sm:gap-3.5 items-start py-2 sm:py-3">
                <div className="shrink-0 w-8 h-8 sm:w-[38px] sm:h-[38px] rounded-lg bg-primary-tint text-primary flex items-center justify-center">
                  <Mic className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
                </div>
                <div>
                  <b className="block text-[13.5px] sm:text-[16.5px] text-ink">Weekly mock interviews</b>
                  <p className="text-[12px] sm:text-[14.5px] text-muted mt-0.5">Face real HR-round pressure every week and get personal feedback to improve fast.</p>
                </div>
              </li>
              <li className="flex gap-2.5 sm:gap-3.5 items-start py-2 sm:py-3">
                <div className="shrink-0 w-8 h-8 sm:w-[38px] sm:h-[38px] rounded-lg bg-primary-tint text-primary flex items-center justify-center">
                  <FileText className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
                </div>
                <div>
                  <b className="block text-[13.5px] sm:text-[16.5px] text-ink">Resume & LinkedIn makeover</b>
                  <p className="text-[12px] sm:text-[14.5px] text-muted mt-0.5">Professional profile optimisation that gets you shortlisted, not skipped.</p>
                </div>
              </li>
              <li className="flex gap-2.5 sm:gap-3.5 items-start py-2 sm:py-3">
                <div className="shrink-0 w-8 h-8 sm:w-[38px] sm:h-[38px] rounded-lg bg-primary-tint text-primary flex items-center justify-center">
                  <Briefcase className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
                </div>
                <div>
                  <b className="block text-[13.5px] sm:text-[16.5px] text-ink">Placement till you're placed</b>
                  <p className="text-[12px] sm:text-[14.5px] text-muted mt-0.5">Lifetime dedicated placement support with 250+ drives already conducted.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section></FadeIn>

      {/* How it Works */}
      <FadeIn><section id="how" className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20 bg-soft">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6">
          <Eyebrow color="blue">The Process</Eyebrow>
          <SectionHeading>Your 30-day journey — from enrolled to employed</SectionHeading>
          <SectionSub>A structured, mentor-led path. No guesswork.</SectionSub>
          
          <div className="flex lg:grid lg:grid-cols-5 gap-3 sm:gap-5 overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible snap-x snap-mandatory [counter-reset:step]">
            
            <div className="flex-[0_0_64%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl p-3.5 sm:p-5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-blue-900/30 text-[#0080ff] dark:text-blue-400 border border-current dark:border-transparent mb-2.5 sm:mb-3.5"><Compass className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <small className="block text-[10px] sm:text-[12px] font-bold text-muted uppercase tracking-[0.6px] mb-1 sm:mb-1.5">Day 1</small>
              <h3 className="text-[13.5px] sm:text-[16px] font-normal mb-1 sm:mb-1.5 text-ink">Join & Orientation</h3>
              <p className="text-[12px] sm:text-[14px] text-muted leading-[1.45]">Meet your mentor and get your personalised career roadmap.</p>
            </div>

            <div className="flex-[0_0_64%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-red-500/5 border border-border rounded-xl p-3.5 sm:p-5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-current dark:border-transparent mb-2.5 sm:mb-3.5"><BookOpen className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <small className="block text-[10px] sm:text-[12px] font-bold text-muted uppercase tracking-[0.6px] mb-1 sm:mb-1.5">Day 2–15</small>
              <h3 className="text-[13.5px] sm:text-[16px] font-normal mb-1 sm:mb-1.5 text-ink">Foundations + Daily Sessions</h3>
              <p className="text-[12px] sm:text-[14px] text-muted leading-[1.45]">Live training, real-world case studies, role plays & assignments.</p>
            </div>

            <div className="flex-[0_0_64%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-yellow-500/5 border border-border rounded-xl p-3.5 sm:p-5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 border border-current dark:border-transparent mb-2.5 sm:mb-3.5"><Users className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <small className="block text-[10px] sm:text-[12px] font-bold text-muted uppercase tracking-[0.6px] mb-1 sm:mb-1.5">Every Week</small>
              <h3 className="text-[13.5px] sm:text-[16px] font-normal mb-1 sm:mb-1.5 text-ink">Weekly Mocks</h3>
              <p className="text-[12px] sm:text-[14px] text-muted leading-[1.45]">Mock interviews with mentor feedback so you improve fast.</p>
            </div>

            <div className="flex-[0_0_64%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-green-500/5 border border-border rounded-xl p-3.5 sm:p-5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-current dark:border-transparent mb-2.5 sm:mb-3.5"><FileCheck className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <small className="block text-[10px] sm:text-[12px] font-bold text-muted uppercase tracking-[0.6px] mb-1 sm:mb-1.5">Day 16–25</small>
              <h3 className="text-[13.5px] sm:text-[16px] font-normal mb-1 sm:mb-1.5 text-ink">Interview Prep</h3>
              <p className="text-[12px] sm:text-[14px] text-muted leading-[1.45]">Resume building, LinkedIn optimisation & HR round practice.</p>
            </div>

            <div className="flex-[0_0_64%] sm:flex-auto shrink-0 snap-start bg-gradient-to-br from-card to-blue-500/5 border border-border rounded-xl p-3.5 sm:p-5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-current dark:border-transparent mb-2.5 sm:mb-3.5"><Trophy className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <small className="block text-[10px] sm:text-[12px] font-bold text-muted uppercase tracking-[0.6px] mb-1 sm:mb-1.5">Day 26–30</small>
              <h3 className="text-[13.5px] sm:text-[16px] font-normal mb-1 sm:mb-1.5 text-ink">Placement Drives</h3>
              <p className="text-[12px] sm:text-[14px] text-muted leading-[1.45]">Interview with hiring partners till you get the offer letter.</p>
            </div>

          </div>
        </div>
      </section></FadeIn>

      {/* Salary Promise */}
      <FadeIn><section className="py-9 sm:py-20 scroll-mt-16 sm:scroll-mt-20">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 md:text-center">
          <Eyebrow color="blue">Salary Promise</Eyebrow>
          <SectionHeading>Whoever you are today, here's where you land</SectionHeading>
          <SectionSub className="md:mx-auto">Freshers, professionals or switchers — every path has a promise.</SectionSub>
          
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6 md:max-w-none max-w-[520px] mx-auto text-left md:text-center">
            
            <div className="bg-gradient-to-br from-card to-red-500/5 border border-border rounded-xl p-3.5 sm:p-9 grid grid-cols-[44px_1fr] sm:block gap-x-3.5 items-center hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="w-11 h-11 sm:w-[60px] sm:h-[60px] rounded-full bg-soft text-ink flex items-center justify-center mx-0 sm:mx-auto mb-0 sm:mb-4.5 col-start-1 row-span-3">
                <GraduationCap className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <div className="text-[10px] sm:text-[14px] font-bold text-muted uppercase tracking-[1px] col-start-2">Freshers</div>
              <div className="text-[19px] sm:text-[38px] font-black text-ink my-0.5 sm:my-2.5 tracking-[-1px] col-start-2">Up to ₹6 LPA</div>
              <p className="text-[11.5px] sm:text-[15px] text-muted col-start-2">Start your career with a strong first package.</p>
            </div>

            <div className="bg-gradient-to-br from-card to-yellow-500/5 border border-border rounded-xl p-3.5 sm:p-9 grid grid-cols-[44px_1fr] sm:block gap-x-3.5 items-center hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="w-11 h-11 sm:w-[60px] sm:h-[60px] rounded-full bg-soft text-ink flex items-center justify-center mx-0 sm:mx-auto mb-0 sm:mb-4.5 col-start-1 row-span-3">
                <Briefcase className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <div className="text-[10px] sm:text-[14px] font-bold text-muted uppercase tracking-[1px] col-start-2">Experienced</div>
              <div className="text-[19px] sm:text-[38px] font-black text-ink my-0.5 sm:my-2.5 tracking-[-1px] col-start-2">Up to ₹13 LPA</div>
              <p className="text-[11.5px] sm:text-[15px] text-muted col-start-2">Leverage your experience into a high-growth role.</p>
            </div>

            <div className="bg-gradient-to-br from-card to-green-500/5 border border-border rounded-xl p-3.5 sm:p-9 grid grid-cols-[44px_1fr] sm:block gap-x-3.5 items-center hover:shadow-xl hover:border-primary/30 sm:hover:-translate-y-2 transition-all">
              <div className="w-11 h-11 sm:w-[60px] sm:h-[60px] rounded-full bg-soft text-ink flex items-center justify-center mx-0 sm:mx-auto mb-0 sm:mb-4.5 col-start-1 row-span-3">
                <RefreshCw className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <div className="text-[10px] sm:text-[14px] font-bold text-muted uppercase tracking-[1px] col-start-2">Career Switchers</div>
              <div className="text-[19px] sm:text-[38px] font-black text-ink my-0.5 sm:my-2.5 tracking-[-1px] col-start-2">Min. 60% hike</div>
              <p className="text-[11.5px] sm:text-[15px] text-muted col-start-2">Switch industries without a salary compromise.</p>
            </div>

          </div>
        </div>
      </section></FadeIn>
    </>
  );
}
