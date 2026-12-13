/* ========================================
   INVITE STUDIO — Sidebar Navigation
   ======================================== */

import { NavLink } from 'react-router-dom';
import { useState } from 'react';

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
          <NavLink to="/" className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-light-primary to-lavender flex items-center justify-center text-light-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">local_florist</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-light-on-surface leading-none">Family Invites</span>
              <span className="font-label text-label-md text-light-on-surface-variant">Brand Placeholder</span>
            </div>
          </NavLink>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container"
            onClick={onClose}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Primary navigation" className="flex flex-col gap-gutter-xs">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-md font-label text-label-lg transition-colors duration-state-change
                ${isActive
                  ? 'bg-gradient-to-r from-light-primary to-peacock text-light-on-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                }
              `}
              onClick={onClose}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom: Host Family & Settings */}
      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change"
          onClick={onClose}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">translate</span>
          <span>Language &amp; Settings</span>
        </NavLink>
        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-light-surface-container border border-light-outline-variant/60">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-coral to-berry text-on-coral flex items-center justify-center font-label text-label-md shrink-0 shadow-sm">
            MS
          </div>
          <div className="min-w-0">
            <p className="font-label text-label-md text-light-on-surface truncate">Meera &amp; Vikram Sharma</p>
            <p className="font-body text-body-md text-light-on-surface-variant truncate">Host Family · Jaipur</p>
          </div>
        </div>
      </div>
    </aside>
  );
}