import { BrowserRouter, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth }      from './context/AuthContext';
import { CartProvider }               from './context/CartContext';
import AppRoutes                      from './routes/AppRoutes';
import Navbar                         from './components/common/Navbar';
import { useState }                   from 'react';

const SIDEBAR_WIDTH = 300;

function Layout() {
  const { user }          = useAuth();
  const location          = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const noNavRoutes = ['/login', '/register', '/'];
  const showNav = user && !noNavRoutes.includes(location.pathname);

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>

      {/* Navbar — passes setSidebarOpen and sidebarOpen */}
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main content — shifts right when sidebar is open */}
      <main style={{
        marginLeft: showNav && sidebarOpen ? `${SIDEBAR_WIDTH}px` : '0px',
        transition: 'margin-left 0.28s cubic-bezier(0.4,0,0.2,1)',
        minHeight: 'calc(100vh - 56px)',
      }}>
        <AppRoutes />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Layout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}