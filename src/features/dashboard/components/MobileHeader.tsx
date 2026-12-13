/* ========================================
   INVITE STUDIO — Mobile Header
   ======================================== */

import { NavLink } from 'react-router-dom';

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-gutter-md py-3 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="flex items-center gap-gutter-sm">
        <button
          id="mobile-menu-open"
          type="button"
          aria-label="Open navigation menu"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container"
          onClick={onMenuClick}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">menu</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">local_florist</span>
          <span className="font-headline text-headline-sm text-light-on-surface">Family Invites</span>
        </div>
      </div>
      <NavLink
        to="/create-event"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
        <span>New Event</span>
      </NavLink>
    </header>
  );
}