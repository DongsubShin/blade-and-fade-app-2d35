import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Layouts
import { UserLayout } from './components/layout/UserLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// Pages
import { LandingPage } from './pages/user/LandingPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
// (Other pages would be imported here)

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public User Routes */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="book" element={<div>Booking Page</div>} />
            <Route path="queue" element={<div>Live Queue Page</div>} />
            <Route path="services" element={<div>Services Page</div>} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="queue" element={<div>Admin Queue Management</div>} />
            <Route path="clients" element={<div>Client CRM</div>} />
            <Route path="analytics" element={<div>Business Analytics</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;