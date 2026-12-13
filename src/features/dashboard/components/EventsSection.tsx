/* ========================================
   INVITE STUDIO — Events Section (Filter + Grid)
   ======================================== */

import { useState } from 'react';
import { NavLink } from 'react-router-dom';

type EventKind = 'all' | 'heritage' | 'secular';

interface EventData {
  kind: Exclude<EventKind, 'all'>;
  badge: string;
  badgeColor: string;
  badgeTextColor: string;
  image: string;
  title: string;
  dateLocation: string;
  status: string;
  statusVariant: 'success' | 'status' | 'warning';
  functions: { label: string; bg: string; color: string }[];
  households: string;
  rsvp: string;
  progress: string;
  progressColor: string;
  footerBg: string;
}

const events: EventData[] = [
  {
    kind: 'heritage',
    badge: 'Muslim Heritage',
    badgeColor: 'var(--color-emerald)',
    badgeTextColor: 'var(--color-on-emerald)',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAxUHVLkHX8jn3A2IQRSBcppAauoPHJaPj64ysq2sXIxoRrYNFo1kqEcLN3d0x9uLRIdey-GGm6UNEHNKsbuyg8bS48MUc0cp6KGgW-7xPCr7BQ5RreUO8r-BlsGTuXGy3I5jw2Y3De5oeiDUBzYP9vKAsd7bCZDwPK7DkLren4O1n4jp_RkyJBwsLfsKBAoES_SBAnkIynlw78-Yk0RzjfEPSrH6ztihIe28vaFX2dmj2twvDhPajUxX_95b92Fg',
    title: "Zoya &amp; Farhan's Nikah &amp; Walima",
    dateLocation: '14–16 Feb 2027 · Hyderabad',
    status: 'Sending Active',
    statusVariant: 'success',
    functions: [
      { label: 'Mehendi', bg: 'var(--color-emerald-container)', color: 'var(--color-on-emerald-container)' },
      { label: 'Nikah', bg: 'var(--color-peacock-container)', color: 'var(--color-on-peacock-container)' },
      { label: 'Walima', bg: 'var(--color-lavender-container)', color: 'var(--color-on-lavender-container)' },
    ],
    households: '186 households · Urdu &amp; English',
    rsvp: '142 / 186',
    progress: '75%',
    progressColor: 'linear-gradient(90deg, var(--color-emerald), var(--color-peacock))',
    footerBg: 'var(--color-warm-ivory)',
  },
  {
    kind: 'heritage',
    badge: 'Christian · Milestone',
    badgeColor: 'var(--color-lavender)',
    badgeTextColor: 'var(--color-on-lavender)',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrCadiYZGKVLGhGE2r0a5nZHD5Ur-Ua8kOnkQK1QNXDFo1a9xaOQotFgO0H9HIpfruo4WZPWaB4gd3HUuWqdFvA5Q0zL7phuRoYcuDu4ka_vPmofjXjpiQ3uVPvrQ71MAWcIBFXEPeAe4CqjuPgQlqKM_GGHZA5tEv9iQSxCK78geE5sX_E1eN4FAPcJjBvMOk0jo7ggtH-kJek3DO8-kKqYU3xta7MXJv3Jc-R1FBcQpp781eyR01MWvv9j3Z7d8g',
    title: "Thomas &amp; Mary's 25th Anniversary",
    dateLocation: '24 Jan 2027 · Kochi',
    status: 'Visits Pending',
    statusVariant: 'status',
    functions: [
      { label: 'Thanksgiving Prayer', bg: 'var(--color-lavender-container)', color: 'var(--color-on-lavender-container)' },
      { label: 'Family Dinner', bg: 'var(--color-coral-container)', color: 'var(--color-on-coral-container)' },
    ],
    households: '42 households · Malayalam &amp; English',
    rsvp: '38 / 42',
    progress: '90%',
    progressColor: 'linear-gradient(90deg, var(--color-lavender), var(--color-berry))',
    footerBg: 'var(--color-surface-container-low)',
  },
  {
    kind: 'secular',
    badge: 'Secular · Open House',
    badgeColor: 'var(--color-coral)',
    badgeTextColor: 'var(--color-on-coral)',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrA8B-SzLr6IKbE1u8CLYeW5TqqD2TvcQAElXwfFP73aHMb3D260_-RXGBIZ0wnWvd9e0E95hI0cDy0UGJeUK6UVEvkaPE1_Vtn3yf58aSP6hpHlUnblnI02gRmPja7rGyx-93tEKKlbj_eD3jn1FBGBOwe5nSqPzt6h3mjMcNIci28bL4vBOjHC91weeV4uZB8GeaGl41hIZTJeC0qwgTh0pUdJPki3pgqYfh1cSQoA4IO49DmF0Zrz_xNLdO7bI9j34jU',
    title: 'New Home Open House — Indiranagar',
    dateLocation: '08 Mar 2027 · Bengaluru',
    status: 'Drafting Cards',
    statusVariant: 'warning',
    functions: [
      { label: 'Morning Tea', bg: 'var(--color-coral-container)', color: 'var(--color-on-coral-container)' },
      { label: 'Housewarming Lunch', bg: 'var(--color-emerald-container)', color: 'var(--color-on-emerald-container)' },
    ],
    households: '26 households · Kannada &amp; English',
    rsvp: '18 / 26',
    progress: '69%',
    progressColor: 'linear-gradient(90deg, var(--color-coral), var(--color-gold-accent))',
    footerBg: 'var(--color-warm-ivory)',
  },
];

function EventCard({ event }: { event: EventData }) {
  const statusVariants = {
    success: 'bg-success-container text-on-success-container',
    status: 'bg-lavender-container text-on-lavender-container',
    warning: 'bg-warning-container text-on-warning-container',
  };

  return (
    <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change flex flex-col justify-between" data-event-kind={event.kind}>
      <div>
        <div className="relative h-44 bg-light-surface-container-low overflow-hidden">
          <img src={event.image} alt="" className="w-full h-full object-cover" loading="lazy" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-label text-label-md shadow-sm" style={{ backgroundColor: event.badgeColor, color: event.badgeTextColor }}>
            {event.badge}
          </span>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface" dangerouslySetInnerHTML={{ __html: event.title }} />
              <p className="font-body text-body-md text-light-on-surface-variant">{event.dateLocation}</p>
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-md shrink-0 ${statusVariants[event.statusVariant]}`}>
              {event.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {event.functions.map((fn, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full font-label text-label-md" style={{ backgroundColor: fn.bg, color: fn.color }}>
                {fn.label}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span dangerouslySetInnerHTML={{ __html: event.households }} />
              <span className="tabular-nums font-label text-label-md text-light-on-surface">{event.rsvp}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
              <div className="h-full rounded-full" style={{ width: event.progress, background: event.progressColor }} />
            </div>
          </div>
        </div>
      </div>

      <footer className="px-gutter-lg py-3 border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm" style={{ backgroundColor: event.footerBg }}>
        <NavLink to="/guests" className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap">
          Manage Guests
        </NavLink>
        <NavLink
          to="/create-event"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container whitespace-nowrap"
        >
          Edit Functions
        </NavLink>
      </footer>
    </article>
  );
}

export function EventsSection() {
  const [filter, setFilter] = useState<EventKind>('all');

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.kind === filter);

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
          {(['all', 'heritage', 'secular'] as EventKind[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`
                px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change
                ${filter === f
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'bg-light-surface-container border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high'
                }
              `}
            >
              {f === 'all' ? 'All (3)' : f === 'heritage' ? 'Faith &amp; Heritage' : 'Secular &amp; Milestones'}
            </button>
          ))}
        </div>
      </div>

      <div id="events-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch">
        {filteredEvents.map((event, index) => (
          <EventCard key={index} event={event} />
        ))}
      </div>
    </section>
  );
}