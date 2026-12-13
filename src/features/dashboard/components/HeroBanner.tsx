/* ========================================
   INVITE STUDIO — Hero Banner
   ======================================== */

import { NavLink } from 'react-router-dom';

export function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-xl p-gutter-lg md:p-gutter-xl text-white shadow-sm"
      style={{
        background: 'linear-gradient(125deg, #4B164C 0%, #6D1E52 55%, #84264F 100%)',
      }}
    >
      {/* Two thin champagne envelope-flap lines on the right edge */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-64 opacity-75"
        viewBox="0 0 260 220"
        preserveAspectRatio="none"
      >
        <line x1="260" y1="0" x2="75" y2="110" stroke="#F3CF85" strokeWidth="1.25" />
        <line x1="260" y1="220" x2="75" y2="110" stroke="#F3CF85" strokeWidth="1.25" />
      </svg>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
        <div className="max-w-xl flex flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 self-start font-label text-label-md uppercase tracking-wider text-[#F3CF85]">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              auto_awesome
            </span>
            Invite Studio
          </span>

          <h1 id="hero-heading" className="font-headline text-headline-lg text-white">
            Your celebrations
          </h1>

          <p className="font-body text-body-md text-white/85">
            Craft culturally rooted invitations and personally invite every household with warmth.
          </p>
        </div>

        {/* Primary vs Secondary Action Hierarchy */}
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <NavLink
            to="/guests"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/35 bg-transparent text-white font-label text-label-lg hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              group_add
            </span>
            Manage Guests
          </NavLink>

          <NavLink
            to="/create-event"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B51654] text-white font-label text-label-lg hover:bg-[#9C1248] shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              add_circle
            </span>
            Create Event
          </NavLink>
        </div>
      </div>
    </section>
  );
}