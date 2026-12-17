/* ========================================
   INVITE STUDIO — Sidebar Navigation
   ======================================== */

import { NavLink } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { path: '/', label: 'Events', icon: 'celebration' },
  { path: '/create-event', label: 'Create Event', icon: 'add_circle' },
  { path: '/guests', label: 'Guests & Households', icon: 'groups' },
  { path: '/design-studio', label: 'Design Studio', icon: 'palette' },
  { path: '/visits-calls', label: 'Personal Visits & Calls', icon: 'volunteer_activism' },
  { path: '/approval-sending', label: 'Approval & Sending', icon: 'mark_email_read' },
  { path: '/rsvp', label: 'RSVP & Responses', icon: 'fact_check' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      id="app-sidebar"
      className={`
        hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0
        fixed lg:static inset-y-0 left-0 z-50 w-72
        bg-light-surface-container-low border-r border-light-outline-variant
        justify-between p-gutter-lg
        transition-transform duration-300 ease-out
        ${isOpen ? 'flex' : 'hidden'}
        ${!isOpen ? 'lg:flex' : ''}
      `}
      aria-label="Primary navigation"
    >
      <div className="flex flex-col gap-gutter-lg">
        {/* Brand Slot */}
        <div className="flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B164C] rounded-md"
          >
            {/* Bespoke Envelope & Wax Seal Emblem */}
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#4B164C] to-[#84264F] border border-[#F3CF85]/35 flex items-center justify-center shadow-sm shrink-0">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="#F3CF85"
                  strokeWidth="1.4"
                />
                <path
                  d="M3.5 6L12 12.5L20.5 6"
                  stroke="#F3CF85"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12.5" r="2.2" fill="#F3CF85" />
              </svg>
            </div>

            {/* Studio Masthead Typography */}
            <div className="flex flex-col gap-0.5">
              <span className="font-headline font-semibold text-[21px] tracking-[-0.01em] text-[#2D202B] leading-none">
                Invite Studio
              </span>
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#84264F]">
                Family workspace
              </span>
            </div>
          </NavLink>

          <button
            type="button"
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container"
            onClick={onClose}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Primary navigation" className="flex flex-col gap-gutter-xs">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-md font-label text-label-lg transition-colors duration-state-change
                ${
                  isActive
                    ? 'bg-[#4B164C] text-white shadow-sm'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface'
                }
              `}
              onClick={onClose}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom: Host Family & Settings */}
      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change"
          onClick={onClose}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            translate
          </span>
          <span>Language & Settings</span>
        </NavLink>
        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-white border border-[#E8DCD6]">
          <div className="w-9 h-9 rounded-full bg-[#4B164C] text-[#F3CF85] flex items-center justify-center font-label text-label-md shrink-0 shadow-sm">
            MS
          </div>
          <div className="min-w-0">
            <p className="font-label text-label-md text-light-on-surface truncate">
              Meera & Vikram Sharma
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant truncate">
              Host Family · Jaipur
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
<div className="px-4 pb-3 pt-1">
  <ThemeToggle />
</div>