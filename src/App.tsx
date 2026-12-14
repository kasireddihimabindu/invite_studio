/* ========================================
   INVITE STUDIO — Root Component
   ======================================== */

import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './features/dashboard/Dashboard';
import CreateEventPage from './features/dashboard/CreateEventPage';
import { initialEvents, type EventData } from './features/dashboard/components/EventsSection';
import { CelebrationProvider } from './features/celebration/CelebrationContext';
import { createCelebration, fetchCelebrations } from './features/celebration/api';
import { type CelebrationFormData } from './features/celebration/types';

const EVENTS_STORAGE_KEY = 'invite_studio_events_v1';

function AppRoutes() {
  const [events, setEvents] = useState<EventData[]>(() => {
    const saved = localStorage.getItem(EVENTS_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as EventData[]) : initialEvents;
  });

  useEffect(() => {
    fetchCelebrations()
      .then((remote) => {
        if (remote.length > 0) {
          localStorage.setItem('invite_studio_celebrations_v1', JSON.stringify(remote));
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

    // Best-effort sync to FastAPI backend when available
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
      // Offline / static hosting fallback already saved in state & localStorage
    });
  }

  return (
    <Routes>
      <Route path="*" element={<Dashboard events={events} />} />
      <Route
        path="/create-event"
        element={<CreateEventPage onCreateEvent={handleCreateEvent} />}
      />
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