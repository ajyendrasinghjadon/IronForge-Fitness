import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import heroImage from '../assets/hero.webp'
import aboutImage from '../assets/about.webp'
import StatsSection from "../components/StatsSection"
import MotivationalBanner from "../components/MotivationalBanner"

export default function Home() {
  return (
    <>
      {/* Hero section: full-width background image with overlay */}
      <section
        className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen min-h-[90vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-label="Hero"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" aria-hidden />
        {/* Content: vertically centered */}
        <div className="relative z-10 flex min-h-[90vh] items-center justify-center">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <motion.div
              className="max-w-3xl text-center lg:text-left"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1 className="text-5xl font-bold uppercase leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-tight">
                Transform Your Body.
                <br className="hidden sm:block" />
                {' '}Build Your Strength.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/95 sm:text-xl">
                Train hard. Stay strong. Premium strength training, fat loss programs, and personal training in IronForge Fitness—we&apos;re here to get you results.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-4 lg:justify-start">
                <Link
                  to="/contact"
                  className="w-full min-w-[10rem] rounded-lg bg-red-600 px-6 py-3.5 text-center text-base font-semibold text-white shadow-md transition-all duration-200 ease-out hover:bg-red-700 hover:shadow-lg active:scale-[0.99] sm:w-auto"
                >
                  Contact Us
                </Link>
                <Link
                  to="/services"
                  className="w-full min-w-[10rem] rounded-lg border-2 border-red-500 bg-red-500/10 px-6 py-3.5 text-center text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 ease-out hover:bg-red-500/20 hover:border-red-500 sm:w-auto"
                >
                  Our Services
                </Link>
              </div>
              <p className="mt-8 text-sm leading-relaxed text-white/80">
                Trusted in Jaipur • 6+ Years Experience • Results That Last
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About section */}
      <section
        className="bg-zinc-900 py-16 shadow-[0_1px_0_0_rgba(255,255,255,0.06)] sm:py-20 md:py-24 mt-20"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left: text content */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-red-500">
                About IronForge Fitness
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
              >
                Where IronForge Gets Strong
              </h2>
              <div className="mt-6 space-y-4 text-zinc-300 leading-relaxed">
                <p>
                  With over 6 years of experience, we&apos;ve helped college students,
                  working professionals, and fitness beginners build strength, lose fat,
                  and stay consistent. From your first session to your next PR, we focus
                  on form, progression, and results you can see and feel.
                </p>
                <p>
                  Our reputation is built on reliable programming, personal attention,
                  and a no-nonsense approach to training. We offer strength training,
                  fat loss programs, personal training, and group classes—all in a
                  premium facility in the heart of Jaipur, Rajasthan.
                </p>
              </div>
              {/* Trust highlights */}
              <div className="mt-8 flex flex-wrap gap-4 sm:gap-6">
                <div className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-3 shadow-sm transition-shadow duration-200 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-red-500">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-zinc-200">
                    6+ Years Experience
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-3 shadow-sm transition-shadow duration-200 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-red-500">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-zinc-200">
                    Member Satisfaction
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-3 shadow-sm transition-shadow duration-200 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-red-500">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-zinc-200">
                    Reliable &amp; Affordable
                  </span>
                </div>
              </div>
            </div>
            {/* Right: about image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-700 shadow-md transition-shadow duration-200 hover:shadow-lg lg:aspect-square lg:min-h-[320px]">
              <img
                src={aboutImage}
                alt="IronForge Fitness gym in Jaipur, Rajasthan"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs */}
      <section className="py-16 sm:py-20 md:py-24" aria-labelledby="programs-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="programs-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Programs
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Choose the program that fits your goals. All designed to deliver real results.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(220,38,38,0.25)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-red-500" aria-hidden>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Strength Training</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Build muscle and power with structured lifting programs. From compound lifts to progressive overload—get stronger, session by session.
              </p>
            </div>
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(220,38,38,0.25)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-red-500" aria-hidden>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Fat Loss Program</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Science-backed training and nutrition focus to help you shed fat while preserving muscle. Sustainable results, not quick fixes.
              </p>
            </div>
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(220,38,38,0.25)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-red-500" aria-hidden>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Personal Training</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                One-on-one sessions tailored to your goals. Custom plans, form checks, and accountability to keep you on track.
              </p>
            </div>
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(220,38,38,0.25)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-red-500" aria-hidden>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Group Fitness Classes</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Train together and stay motivated. High-energy group sessions for all levels—community, consistency, and results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
      <MotivationalBanner />

      {/* Existing value cards - same container flow */}
      <section className="space-y-10 pt-14 md:pt-20">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg">
            <h2 className="text-base font-semibold leading-snug text-white">
              Strength &amp; Conditioning
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Structured programs for building muscle, improving performance, and staying
              injury-free. From beginners to athletes—train smart and get stronger.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg">
            <h2 className="text-base font-semibold leading-snug text-white">
              Personal &amp; Group Training
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              One-on-one sessions and group classes that keep you accountable and motivated.
              Perfect for students and working professionals in Jaipur.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg">
            <h2 className="text-base font-semibold leading-snug text-white">
              Fat Loss &amp; Transformation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Goal-focused programs and support to help you lose fat, gain confidence,
              and build lasting habits. Real results for real people.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
