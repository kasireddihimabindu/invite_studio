import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface AppShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: 'Events', path: '/' },
  { label: 'Create Event', path: '/create-event' },
  { label: 'Guests & Households', path: '/guests' },
  { label: 'Design Studio', path: '/design-studio' },
  { label: 'Personal Visits & Calls', path: '/visits-calls' },
  { label: 'Approval & Sending', path: '/approval-sending' },
  { label: 'RSVP & Responses', path: '/rsvp' },
];

export function AppShell({ children }: AppShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] font-['Lato',sans-serif] text-[#24141B]">
      <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-[#E4DDD2] bg-[#FAF8F5]">
        <div>
          <div className="border-b border-[#EAE4DA] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A1525] text-sm font-bold text-[#F6E2B3]">
                IS
              </div>
              <div>
                <div className="font-['Yrsa',serif] text-lg font-bold leading-tight text-[#2A0E19]">
                  Invite Studio
                </div>
                <div className="text-[10px] font-bold tracking-widest text-[#7E6A72] uppercase">
                  FAMILY WORKSPACE
                </div>
              </div>
            </div>
          </div>

          <nav className="space-y-1 px-3 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? pathname === '/' ||
                    pathname === '/invite_studio' ||
                    pathname === '/invite_studio/'
                  : pathname.endsWith(item.path);

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`flex w-full cursor-pointer items-center rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#4A1525] font-semibold text-[#FDF9F4] shadow-xs'
                      : 'text-[#3D2931] hover:bg-[#EFE9DF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#EAE4DA] p-3">
          <div className="flex items-center gap-2.5 rounded-xl bg-[#F2ECE3] px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4A1525] text-xs font-bold text-[#FDF9F4]">
              HF
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-[#2A0E19]">
                Host Family
              </div>
              <div className="truncate text-[11px] text-[#735F67]">
                Celebration Workspace
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}