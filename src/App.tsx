/* ========================================
   INVITE STUDIO — Root Component
   ======================================== */

import { Routes, Route } from 'react-router-dom';
import Dashboard from './features/dashboard/Dashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      {/* Future routes will go here */}
    </Routes>
  );
}

export default App;