import { Link } from 'react-router-dom';
import { useCelebrations } from '../features/celebration/CelebrationContext';

export function DashboardEventsSection() {
  const { celebrations, loading } = useCelebrations();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-lg font-bold text-[#2D0E2E]">Created Events</h2>
          <p className="text-xs text-[#6E5668]">
            Sorted by upcoming date · Each family chooses its own tradition, script, and visual style
          </p>
        </div>
        <Link
          to="/create-event"
          className="rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-4 py-2 text-xs font-semibold text-white"
        >
          + Create Event
        </Link>
      </div>

      {loading ? (
        <div className="text-xs text-[#6E5668]">Loading celebrations...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {celebrations.map((event) => {
            const firstFn = event.functions[0];
            return (
              <div
                key={event.id}
                className="rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-4 shadow-2xs space-y-3"
              >
                <span className="inline-block rounded-full bg-[#4B164C] px-3 py-1 text-[11px] font-medium text-[#F3CF85]">
                  {event.traditionStyle}
                </span>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2D0E2E]">
                    {event.eventTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#6E5668]">
                    {firstFn ? `${firstFn.date} · ${firstFn.city}` : event.hostFamilyName}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {event.functions.map((fn) => (
                    <span
                      key={fn.id}
                      className="rounded-full bg-[#F8EEF2] px-2.5 py-0.5 text-[11px] font-medium text-[#84264F]"
                    >
                      {fn.name}
                    </span>
                  ))}
                </div>
                <div className="border-t border-[#EADCE4] pt-2 text-[11px] text-[#6E5668]">
                  {event.languages.join(' & ')}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}