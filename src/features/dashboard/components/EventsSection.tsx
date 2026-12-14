/* ========================================
   INVITE STUDIO — Events Section (Filter + Grid)
   ======================================== */

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { resolvePublicPath } from '@/lib/assetPath';

export type EventKind = 'heritage' | 'secular';
export type EventStatusVariant = 'delivered' | 'pending' | 'neutral';

export interface EventData {
  id: string;
  title: string;
  kind: EventKind;
  badge: string;
  badgeStyle?: string;
  image: string;
  dateLocation: string;
  status: string;
  statusVariant: EventStatusVariant;
  households: string;
  rsvp: string;
  progress: string;
  functions: string[];
  languages?: string;
  hostFamily?: string;
  tradition?: string;
}

export const initialEvents: EventData[] = [
  {
    id: 'zoya-farhan',
    kind: 'heritage',
    badge: 'Muslim Heritage',
    badgeStyle:
      'bg-[#4B164C] text-[#FFF9F2] border border-[#F3CF85]/50 ring-1 ring-[#4B164C]/40',
    image: '/images/walima-garden.webp',
    title: "Zoya & Farhan's Nikah & Walima",
    dateLocation: '14–16 Feb 2027 · Hyderabad',
    status: 'Invites Delivered',
    statusVariant: 'delivered',
    functions: ['Mehendi', 'Nikah', 'Walima'],
    households: '186 households · Urdu & English',
    rsvp: '142 / 186',
    progress: '75%',
  },
  {
    id: 'thomas-mary',
    kind: 'heritage',
    badge: 'Christian · Milestone',
    badgeStyle:
      'bg-[#7A2348] text-[#FFF9F2] border border-[#F3CF85]/50 ring-1 ring-[#7A2348]/40',
    image: '/images/anniversary.jpg',
    title: "Thomas & Mary's 25th Anniversary",
    dateLocation: '24 Jan 2027 · Kochi',
    status: 'Visits Pending',
    statusVariant: 'pending',
    functions: ['Thanksgiving Prayer', 'Family Dinner'],
    households: '42 households · Malayalam & English',
    rsvp: '38 / 42',
    progress: '90%',
  },
  {
    id: 'indiranagar-open-house',
    kind: 'secular',
    badge: 'Secular · Open House',
    badgeStyle:
      'bg-[#9E1B4F] text-[#FFF9F2] border border-[#F3CF85]/50 ring-1 ring-[#9E1B4F]/40',
    image: '/images/housewarming.jpg',
    title: 'New Home Open House — Indiranagar',
    dateLocation: '08 Mar 2027 · Bengaluru',
    status: 'Drafting Cards',
    statusVariant: 'neutral',
    functions: ['Morning Tea', 'Housewarming Lunch'],
    households: '26 households · Kannada & English',
    rsvp: '18 / 26',
    progress: '69%',
  },
];

function EventCard({ event }: { event: EventData }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = resolvePublicPath(event.image);
  const statusVariants = {
    delivered: 'bg-[#D5F5EA] text-[#084031]',
    pending: 'bg-[#FFF0D1] text-[#5C3500]',
    neutral: 'bg-[#F5EBF5] text-[#4B164C]',
  };

  const resolvedBadgeStyle =
    event.badgeStyle ??
    (event.kind === 'heritage'
      ? 'bg-[#4B164C] text-[#FFF9F2] border border-[#F3CF85]/50 ring-1 ring-[#4B164C]/40'
      : 'bg-[#9E1B4F] text-[#FFF9F2] border border-[#F3CF85]/50 ring-1 ring-[#9E1B4F]/40');

  return (
    <article
      className="h-full bg-white border border-[#E8DCD6] rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change flex flex-col justify-between"
      data-event-kind={event.kind}
    >
      <div>
        {/* Full-width top stationery artwork banner */}
        <div className="relative h-52 w-full bg-[#F6EFE6] border-b border-[#E8DCD6] overflow-hidden">
          {!imgFailed && imageSrc ? (
            <img
              src={imageSrc}
              alt={event.title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FAF1E8] via-[#F4E6DC] to-[#FFF9F2] text-[#4B164C] font-headline text-headline-sm">
              {event.title}
            </div>
          )}

          {/* Highlighted stationery category badge */}
          <span
            className={`
              inline-flex items-center gap-1.5 absolute top-3.5 left-3.5 z-10
              px-3 py-1 rounded-full font-label text-label-md whitespace-nowrap
              shadow-[0_2px_8px_rgba(45,32,43,0.22)] backdrop-blur-xs
              ${resolvedBadgeStyle}
            `}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#F3CF85] shrink-0"
              aria-hidden="true"
            />
            <span>{event.badge}</span>
          </span>
        </div>

        {/* Stacked title, status, functions & RSVP progress */}
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-headline text-headline-sm text-[#2D202B] leading-snug">
                {event.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {event.dateLocation}
              </p>
            </div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-md shrink-0 whitespace-nowrap ${statusVariants[event.statusVariant]}`}
            >
              {event.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {event.functions.map((fn, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full font-label text-label-md bg-[#F5EBF5] text-[#4B164C]"
              >
                {fn}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span>{event.households}</span>
              <span className="tabular-nums font-label text-label-md text-light-on-surface">
                {event.rsvp}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F3E8DF] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: event.progress,
                  backgroundColor:
                    event.statusVariant === 'delivered'
                      ? '#0F6B54'
                      : event.statusVariant === 'pending'
                        ? '#9A5B00'
                        : '#4B164C',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <footer className="px-gutter-lg py-3 border-t border-[#E8DCD6] bg-[#FFF9F2] flex items-center justify-between gap-gutter-sm">
        <NavLink
          to="/guests"
          className="font-label text-label-lg text-[#4B164C] hover:underline whitespace-nowrap"
        >
          Manage Guests
        </NavLink>
        <NavLink
          to="/create-event"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white border border-[#E8DCD6] text-[#4B164C] font-label text-label-md hover:bg-[#F5EBF5] whitespace-nowrap"
        >
          Edit Functions
        </NavLink>
      </footer>
    </article>
  );
}

export function EventsSection({ events }: { events: EventData[] }) {
  const [filter, setFilter] = useState<'all' | EventKind>('all');

  const filteredEvents = filter === 'all' ? events : events.filter((e) => e.kind === filter);

  return (
    <section aria-labelledby="events-heading" className="flex flex-col gap-gutter-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <div>
          <h2 id="events-heading" className="font-headline text-headline-md text-light-on-surface">
            Created Events
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Sorted by upcoming date · Each family chooses its own tradition, script, and visual style
          </p>
        </div>
        <div role="group" aria-label="Filter events by style" className="flex flex-wrap items-center gap-1.5">
          {(['all', 'heritage', 'secular'] as ('all' | EventKind)[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`
                px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change
                ${
                  filter === f
                    ? 'bg-[#4B164C] text-white shadow-sm'
                    : 'bg-white border border-[#E8DCD6] text-light-on-surface hover:bg-[#F5EBF5]'
                }
              `}
            >
              {f === 'all'
                ? `All (${events.length})`
                : f === 'heritage'
                  ? 'Faith & Heritage'
                  : 'Secular & Milestones'}
            </button>
          ))}
        </div>
      </div>

      <div
        id="events-grid"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}