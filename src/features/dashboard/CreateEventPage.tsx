/* ========================================
   INVITE STUDIO — Create Event Flow
   ======================================== */

import { useState, type FormEvent } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import type { EventData } from './components/EventsSection';

interface CreateEventPageProps {
  onCreateEvent: (newEvent: EventData) => void;
}

const DEFAULT_COVER =
  'https://lh3.googleusercontent.com/aida/ALJJyrAxUHVLkHX8jn3A2IQRSBcppAauoPHJaPj64ysq2sXIxoRrYNFo1kqEcLN3d0x9uLRIdey-GGm6UNEHNKsbuyg8bS48MUc0cp6KGgW-7xPCr7BQ5RreUO8r-BlsGTuXGy3I5jw2Y3De5oeiDUBzYP9vKAsd7bCZDwPK7DkLren4O1n4jp_RkyJBwsLfsKBAoES_SBAnkIynlw78-Yk0RzjfEPSrH6ztihIe28vaFX2dmj2twvDhPajUxX_95b92Fg';

export default function CreateEventPage({ onCreateEvent }: CreateEventPageProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [dateLocation, setDateLocation] = useState('');
  const [kind, setKind] = useState<'heritage' | 'secular'>('heritage');
  const [traditionLabel, setTraditionLabel] = useState('Hindu Heritage');
  const [functionsInput, setFunctionsInput] = useState('Mehendi, Sangeet, Wedding');
  const [householdsCount, setHouseholdsCount] = useState('120');
  const [languages, setLanguages] = useState('Hindi & English');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedFunctions = functionsInput
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);

    const newEvent: EventData = {
      id: `event-${Date.now()}`,
      kind,
      badge: traditionLabel.trim() || (kind === 'heritage' ? 'Family Heritage' : 'Milestone'),
      image: DEFAULT_COVER,
      title: title.trim(),
      dateLocation: dateLocation.trim() || 'Upcoming · Bengaluru',
      status: 'Drafting Cards',
      statusVariant: 'neutral',
      functions: parsedFunctions.length > 0 ? parsedFunctions : ['Main Celebration'],
      households: `${householdsCount || 0} households · ${languages.trim() || 'English'}`,
      rsvp: `0 / ${householdsCount || 0}`,
      progress: '12%',
    };

    onCreateEvent(newEvent);
    navigate('/');
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FFF9F2] text-[#2D202B]">
      <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#2D202B]/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 min-w-0 flex flex-col">
        <div className="p-gutter-md md:p-gutter-lg lg:p-gutter-xl max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
          {/* Top Breadcrumb */}
          <div className="flex items-center justify-between">
            <NavLink
              to="/"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-[#4B164C] hover:underline"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Back to Celebrations
            </NavLink>
          </div>

          {/* Printed Invitation Header */}
          <header className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] p-gutter-lg md:p-gutter-xl text-white shadow-sm">
            {/* Champagne envelope-flap decorative lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-48 opacity-60"
              viewBox="0 0 200 200"
              preserveAspectRatio="none"
            >
              <line x1="200" y1="0" x2="60" y2="100" stroke="#F3CF85" strokeWidth="1" />
              <line x1="200" y1="200" x2="60" y2="100" stroke="#F3CF85" strokeWidth="1" />
            </svg>
            <p className="font-label text-label-md uppercase tracking-wider text-[#F3CF85]">
              Invite Studio · New Celebration
            </p>
            <h1 className="font-headline text-headline-lg text-white mt-1">
              Create a Celebration
            </h1>
            <p className="font-body text-body-md text-white/85 mt-1 max-w-xl">
              Set the occasion, functions, and guest languages. You can refine card artwork and
              approve invitations before anything is sent.
            </p>
          </header>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#E8DCD6] rounded-xl p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-title" className="font-label text-label-md text-[#2D202B]">
                Celebration Title *
              </label>
              <input
                id="event-title"
                type="text"
                required
                placeholder="e.g., Aarav & Diya's Wedding"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-lg text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-date-loc" className="font-label text-label-md text-[#2D202B]">
                  Dates & City
                </label>
                <input
                  id="event-date-loc"
                  type="text"
                  placeholder="e.g., 18–20 Nov 2026 · Jaipur"
                  value={dateLocation}
                  onChange={(e) => setDateLocation(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-kind" className="font-label text-label-md text-[#2D202B]">
                  Celebration Category
                </label>
                <select
                  id="event-kind"
                  value={kind}
                  onChange={(e) => {
                    const nextKind = e.target.value as 'heritage' | 'secular';
                    setKind(nextKind);
                    setTraditionLabel(
                      nextKind === 'heritage' ? 'Hindu Heritage' : 'Secular · Milestone'
                    );
                  }}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                >
                  <option value="heritage">Faith & Heritage</option>
                  <option value="secular">Secular & Milestones</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-badge" className="font-label text-label-md text-[#2D202B]">
                  Tradition or Style Tag
                </label>
                <input
                  id="event-badge"
                  type="text"
                  placeholder="e.g., Hindu Heritage"
                  value={traditionLabel}
                  onChange={(e) => setTraditionLabel(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-functions" className="font-label text-label-md text-[#2D202B]">
                  Functions (comma-separated)
                </label>
                <input
                  id="event-functions"
                  type="text"
                  placeholder="Mehendi, Sangeet, Wedding"
                  value={functionsInput}
                  onChange={(e) => setFunctionsInput(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-households" className="font-label text-label-md text-[#2D202B]">
                  Estimated Households
                </label>
                <input
                  id="event-households"
                  type="number"
                  min={1}
                  value={householdsCount}
                  onChange={(e) => setHouseholdsCount(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-languages" className="font-label text-label-md text-[#2D202B]">
                  Invitation Languages
                </label>
                <input
                  id="event-languages"
                  type="text"
                  placeholder="e.g., Hindi & English"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-[#FFF9F2] border border-[#E8DCD6] font-body text-body-md text-[#2D202B] focus:outline-none focus:border-[#4B164C]"
                />
              </div>
            </div>

            <div className="pt-gutter-md border-t border-[#E8DCD6] flex items-center justify-end gap-gutter-sm">
              <NavLink
                to="/"
                className="px-4 py-2.5 rounded-md border border-[#E8DCD6] bg-white text-[#2D202B] font-label text-label-lg hover:bg-[#FFF9F2]"
              >
                Cancel
              </NavLink>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-[#B51654] text-white font-label text-label-lg hover:bg-[#9B1247] shadow-sm transition-colors cursor-pointer"
              >
                Create Celebration
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}