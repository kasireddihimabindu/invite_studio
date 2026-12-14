/* ========================================
   INVITE STUDIO — Root Component
   ======================================== */

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './features/dashboard/Dashboard';
import CreateEventPage from './features/dashboard/CreateEventPage';
import { initialEvents, type EventData } from './features/dashboard/components/EventsSection';

function App() {
  const [events, setEvents] = useState<EventData[]>(initialEvents);

  function handleCreateEvent(newEvent: EventData) {
    setEvents((prev) => [newEvent, ...prev]);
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

export default App;