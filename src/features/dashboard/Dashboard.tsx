/* ========================================
   INVITE STUDIO — Dashboard Page
   ======================================== */

import { useState } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { HeroBanner } from './components/HeroBanner';
import { MetricCards } from './components/MetricCards';
import { EventsSection, type EventData } from './components/EventsSection';
import { AttentionSection } from './components/AttentionSection';

export default function Dashboard({ events }: { events: EventData[] }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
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
        <div className="p-gutter-md md:p-gutter-lg lg:p-gutter-xl max-w-7xl mx-auto w-full flex flex-col gap-gutter-xl">
          <HeroBanner />
          <MetricCards eventCount={events.length} />
          <EventsSection events={events} />
          <AttentionSection />
        </div>
      </main>
    </div>
  );
}