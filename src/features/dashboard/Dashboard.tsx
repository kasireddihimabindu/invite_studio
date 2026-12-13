/* ========================================
   INVITE STUDIO — Dashboard Page
   ======================================== */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { HeroBanner } from './components/HeroBanner';
import { MetricCards } from './components/MetricCards';
import { EventsSection } from './components/EventsSection';
import { AttentionSection } from './components/AttentionSection';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-light-on-surface/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 flex flex-col">
        <div className="p-gutter-md md:p-gutter-lg lg:p-gutter-xl max-w-7xl mx-auto w-full flex flex-col gap-gutter-xl">
          <HeroBanner />
          <MetricCards />
          <EventsSection />
          <AttentionSection />
        </div>
      </main>
    </div>
  );
}