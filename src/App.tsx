/* ========================================
   INVITE STUDIO — Root Component
   ======================================== */

import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './features/dashboard/Dashboard';
import CreateEventPage from './features/dashboard/CreateEventPage';
import { initialEvents, type EventData } from './features/dashboard/components/EventsSection';
import { Sidebar } from './components/Sidebar';
import { CelebrationProvider } from './features/celebration/CelebrationContext';
import { createCelebration, fetchCelebrations } from './features/celebration/api';
import { type CelebrationFormData } from './features/celebration/types';
import { GuestsPage } from './features/guests/GuestsPage';

const EVENTS_STORAGE_KEY = 'invite_studio_events_v1';

function SecondaryPageLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FFF9F2] text-[#2D202B]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#2D202B]/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 min-w-0 flex flex-col">{children}</main>
    </div>
  );
}

function AppRoutes() {
  const [events, setEvents] = useState<EventData[]>(() => {
    try {
      const saved = localStorage.getItem(EVENTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as EventData[]) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  useEffect(() => {
    fetchCelebrations()
      .then((remote) => {
        if (Array.isArray(remote) && remote.length > 0) {
          localStorage.setItem(
            'invite_studio_celebrations_v1',
            JSON.stringify(remote)
          );
        }
      })
      .catch(() => {
        // Keep static/localStorage events when FastAPI server is not running
      });
  }, []);

  function handleCreateEvent(newEvent: EventData) {
    setEvents((prev) => {
      const updated = [newEvent, ...prev];
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    const apiPayload: CelebrationFormData = {
      occasion: 'wedding',
      eventTitle: newEvent.title ?? 'New Celebration',
      hostFamilyName: newEvent.hostFamily ?? 'Host Family',
      traditionStyle: newEvent.tradition ?? 'Cultural / Traditional',
      visualStyle: 'Traditional Heritage',
      languages: ['English'],
      functions: [],
      invocation: 'none',
      greetingTone: 'warm_respectful',
    };

    createCelebration(apiPayload).catch(() => {
      // Offline fallback already saved
    });
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard events={events} />} />
      <Route
        path="/create-event"
        element={
          <SecondaryPageLayout>
            <CreateEventPage onCreateEvent={handleCreateEvent} />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/guests"
        element={
          <SecondaryPageLayout>
            <GuestsPage />
          </SecondaryPageLayout>
        }
      />
      <Route path="*" element={<Dashboard events={events} />} />
    </Routes>
  );
}

function App() {
  return (
    <CelebrationProvider>
      <AppRoutes />
    </CelebrationProvider>
  );
}

export default App;