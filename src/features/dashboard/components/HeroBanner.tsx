/* ========================================
   INVITE STUDIO — Hero Banner
   ======================================== */

import { NavLink } from 'react-router-dom';

export function HeroBanner() {
  return (
    <header className="rounded-xl bg-gradient-to-r from-light-primary via-peacock to-lavender text-light-on-primary p-gutter-lg md:p-gutter-xl shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-on-primary/15 text-light-on-primary font-label text-label-md mb-2">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">auto_awesome</span>
          <span>Contemporary Celebration Workspace</span>
        </div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
          Your Family Celebrations
        </h1>
        <p className="font-body text-body-lg text-light-on-primary/90 text-pretty mt-gutter-xs">
          Craft culturally rooted invitations and personally invite every household with warmth.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
        <NavLink
          to="/guests"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-all duration-state-change hover:bg-light-surface-container shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">group_add</span>
          <span>Manage Guests</span>
        </NavLink>
        <NavLink
          to="/create-event"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-coral text-on-coral font-label text-label-lg transition-all duration-state-change hover:bg-berry shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add_circle</span>
          <span>Create Event</span>
        </NavLink>
      </div>
    </header>
  );
}