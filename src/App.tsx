import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './features/dashboard/Dashboard';
import CreateEventPage from './features/dashboard/CreateEventPage';
import { initialEvents, type EventData } from './features/dashboard/components/EventsSection';
import { Sidebar } from './components/Sidebar';
import { CelebrationProvider } from './features/celebration/CelebrationContext';
import { ThemeProvider } from './features/theme/ThemeContext';
import { createCelebration, fetchCelebrations } from './features/celebration/api';
import { type CelebrationFormData } from './features/celebration/types';
import { GuestsPage } from './features/guests/GuestsPage';
import { DesignStudioPage } from './features/design-studio/DesignStudioPage';
import { PersonalVisitsCallsPage } from './features/visits/PersonalVisitsCallsPage';
import ApprovalSending from './pages/ApprovalSending';
import RsvpResponses from './pages/RsvpResponses';

const EVENTS_STORAGE_KEY = 'invite_studio_events_v1';

function SecondaryPageLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      data-page-root
      className="min-h-screen flex flex-col lg:flex-row app-page-shell"
    >
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center border-b border-[#E4DDD2] bg-[#FAF8F5]/90 px-4 py-2.5 lg:hidden dark:border-[#2D3748] dark:bg-[#181D28]/90">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-bold text-[#281B30] dark:border-[#334155] dark:bg-[#1E2534] dark:text-[#F1F5F9]"
          >
            Menu
          </button>
        </div>
        {children}
      </main>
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
        // Keep static/localStorage events when API is not running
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
      <Route
        path="/design-studio"
        element={
          <SecondaryPageLayout>
            <DesignStudioPage />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/visits-calls"
        element={
          <SecondaryPageLayout>
            <PersonalVisitsCallsPage />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/personal-visits-calls"
        element={
          <SecondaryPageLayout>
            <PersonalVisitsCallsPage />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/approval-sending"
        element={
          <SecondaryPageLayout>
            <ApprovalSending />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/invite_studio/approval-sending"
        element={
          <SecondaryPageLayout>
            <ApprovalSending />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/rsvp"
        element={
          <SecondaryPageLayout>
            <RsvpResponses />
          </SecondaryPageLayout>
        }
      />
      <Route
        path="/invite_studio/rsvp"
        element={
          <SecondaryPageLayout>
            <RsvpResponses />
          </SecondaryPageLayout>
        }
      />
      <Route path="*" element={<Dashboard events={events} />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CelebrationProvider>
        <AppRoutes />
      </CelebrationProvider>
    </ThemeProvider>
  );
}

export default App;