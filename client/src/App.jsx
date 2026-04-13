import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Loading from './components/common/Loading';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageContributions from './pages/admin/ManageContributions';
import ManageUsers from './pages/admin/ManageUsers';
import { Toaster } from 'react-hot-toast';
import { Link } from 'react-router-dom';

// Protected Route Wrapper
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <Loading fullScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/dashboard" replace />;
  
  return children;
};

const Layout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow flex flex-col">
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Admin Layout with local nav
const AdminLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <div className="bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 flex gap-4 overflow-x-auto py-2">
         <Link to="/admin" className="text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap px-3 py-1.5 rounded bg-white/5">Overview</Link>
         <Link to="/admin/contributions" className="text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap px-3 py-1.5 rounded bg-white/5">Contributions</Link>
         <Link to="/admin/users" className="text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap px-3 py-1.5 rounded bg-white/5">Users</Link>
      </div>
    </div>
    <main className="flex-grow flex flex-col">
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      }} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          
          <Route path="dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          
          <Route path="profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />
        </Route>

        <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="contributions" element={<ManageContributions />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
