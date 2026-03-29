import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import api from '../../services/api';

const SIDEBAR_WIDTH = 260;

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const { user, logout } = useAuth();
  const { count }        = useCart();
  const navigate         = useNavigate();
  const location         = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        setUnreadCount((res.data || []).filter(n => !n.is_read).length);
      } catch (_) {}
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
    setSidebarOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const farmerLinks = [
    { to: '/dashboard/farmer', label: 'Dashboard',     icon: '📊' },
    { to: '/farmer/products',  label: 'My Products',   icon: '🥦' },
    { to: '/farmer/orders',    label: 'Orders',        icon: '📦' },
    { to: '/products/add',     label: 'Add Product',   icon: '➕' },
    { to: '/notifications',    label: 'Notifications', icon: '🔔', badge: unreadCount > 0 ? unreadCount : null },
  ];

  const buyerLinks = [
    { to: '/dashboard/buyer', label: 'Dashboard',     icon: '📊' },
    { to: '/buyer/products',  label: 'Browse',        icon: '🛒' },
    { to: '/buyer/orders',    label: 'My Orders',     icon: '📦' },
    { to: '/checkout',        label: 'Cart',          icon: '🧺', badge: count > 0 ? count : null },
    { to: '/notifications',   label: 'Notifications', icon: '🔔', badge: unreadCount > 0 ? unreadCount : null },
  ];

  const adminLinks = [
    { to: '/dashboard/admin', label: 'Dashboard',     icon: '📊' },
    { to: '/products',        label: 'Products',      icon: '🥦' },
    { to: '/orders',          label: 'Orders',        icon: '📦' },
    { to: '/admin/users',     label: 'Users',         icon: '👥' },
    { to: '/notifications',   label: 'Notifications', icon: '🔔', badge: unreadCount > 0 ? unreadCount : null },
  ];

  const links =
    user?.role === 'farmer' ? farmerLinks :
    user?.role === 'admin'  ? adminLinks  :
    user?.role === 'buyer'  ? buyerLinks  : [];

  const gradients = {
    farmer: 'linear-gradient(135deg, #14532d, #16a34a)',
    buyer:  'linear-gradient(135deg, #1e3a5f, #2563eb)',
    admin:  'linear-gradient(135deg, #1e1b4b, #4f46e5)',
  };

  const sideGradients = {
    farmer: 'linear-gradient(180deg, #14532d 0%, #166534 50%, #16a34a 100%)',
    buyer:  'linear-gradient(180deg, #1e3a5f 0%, #1e40af 50%, #2563eb 100%)',
    admin:  'linear-gradient(180deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%)',
  };

  const roleColors = {
    farmer: { color: '#16a34a', bg: '#f0fdf4' },
    buyer:  { color: '#2563eb', bg: '#eff6ff' },
    admin:  { color: '#4f46e5', bg: '#f5f3ff' },
  };

  const roleIcons = { farmer: '🌾', buyer: '🛒', admin: '👑' };

  const topbar    = user ? (gradients[user.role]     || gradients.buyer)     : gradients.farmer;
  const sidebar   = user ? (sideGradients[user.role] || sideGradients.buyer) : sideGradients.farmer;
  const roleStyle = user ? (roleColors[user.role]    || roleColors.buyer)    : null;

  return (
    <>
      {/* ── TOP BAR ── */}
      <div style={{
        background: topbar,
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
        fontFamily: 'Segoe UI, sans-serif',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>

          {/* Hamburger */}
          {user && (
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
              background: sidebarOpen ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white', width: '38px', height: '38px', borderRadius: '8px',
              cursor: 'pointer', fontSize: '18px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}>
              {sidebarOpen ? '✕' : '☰'}
            </button>
          )}

          {/* Logo */}
          <Link to={user ? (
            user.role === 'farmer' ? '/dashboard/farmer' :
            user.role === 'admin'  ? '/dashboard/admin'  : '/dashboard/buyer'
          ) : '/'} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🌾</span>
            <span style={{ fontSize: '17px', fontWeight: '900', color: 'white', letterSpacing: '-0.5px' }}>AgriDirect</span>
          </Link>
        </div>

        {/* Right Side */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

            {/* Notification Bell */}
            <Link to="/notifications" style={{
              position: 'relative', textDecoration: 'none',
              background: isActive('/notifications') ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white', width: '38px', height: '38px', borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = isActive('/notifications') ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.15)'}
            >
              🔔
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-5px', right: '-5px',
                  background: '#ef4444', color: 'white',
                  borderRadius: '50%', width: '18px', height: '18px',
                  fontSize: '10px', fontWeight: '800',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid white',
                }}>{unreadCount > 9 ? '9+' : unreadCount}</span>
              )}
            </Link>

            {/* Logout */}
            <button onClick={handleLogout} style={{
              background: 'rgba(239,68,68,0.15)', color: '#fca5a5',
              border: '1px solid rgba(239,68,68,0.3)',
              padding: '6px 14px', borderRadius: '8px',
              fontWeight: '700', fontSize: '13px', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.color = '#fca5a5'; }}
            >Logout</button>
          </div>
        )}
      </div>

      {/* ── OVERLAY ── */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.35)',
          zIndex: 1098,
        }} />
      )}

      {/* ── SIDEBAR ── */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0,
        width: `${SIDEBAR_WIDTH}px`,
        height: '100vh',
        background: sidebar,
        zIndex: 1099,
        transform: sidebarOpen ? 'translateX(0)' : `translateX(-${SIDEBAR_WIDTH}px)`,
        transition: 'transform 0.28s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: sidebarOpen ? '6px 0 32px rgba(0,0,0,0.2)' : 'none',
        fontFamily: 'Segoe UI, sans-serif',
      }}>

        {/* Sidebar Header */}
        <div style={{
          padding: '16px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          height: '56px', boxSizing: 'border-box',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '20px' }}>🌾</span>
            <span style={{ fontSize: '16px', fontWeight: '900', color: 'white' }}>AgriDirect</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} style={{
            background: 'rgba(255,255,255,0.12)', border: 'none', color: 'white',
            width: '30px', height: '30px', borderRadius: '6px',
            cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        {/* User Info — clicks go to profile */}
        {user && (
          <Link to="/profile" onClick={() => setSidebarOpen(false)}
            style={{ textDecoration: 'none', display: 'block', padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)', borderRadius: '12px',
              padding: '12px', display: 'flex', alignItems: 'center', gap: '12px',
              border: isActive('/profile') ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              {user.profile_photo ? (
                <img src={`http://127.0.0.1:8000/storage/${user.profile_photo}`} alt="avatar"
                  style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.4)', flexShrink: 0 }}
                />
              ) : (
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: roleStyle?.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0, border: '2px solid rgba(255,255,255,0.3)' }}>
                  {roleIcons[user.role]}
                </div>
              )}
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ fontWeight: '800', color: 'white', fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)', textTransform: 'capitalize', marginTop: '1px' }}>{user.role}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
              </div>
              <div style={{ fontSize: '14px', flexShrink: 0, opacity: 0.6 }}>✏️</div>
            </div>
          </Link>
        )}

        {/* Nav Links */}
        <nav style={{ flex: 1, padding: '10px', overflowY: 'auto' }}>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.2px', padding: '8px 8px 6px', marginBottom: '2px' }}>
            Menu
          </div>
          {links.map(link => {
            const active = isActive(link.to);
            return (
              <Link key={link.to} to={link.to} onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 12px', borderRadius: '10px', marginBottom: '3px',
                  textDecoration: 'none',
                  background: active ? 'rgba(255,255,255,0.18)' : 'transparent',
                  border: active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
                  color: active ? 'white' : 'rgba(255,255,255,0.75)',
                  fontWeight: active ? '800' : '600',
                  fontSize: '14px',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => {
                  if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }
                }}
                onMouseLeave={e => {
                  if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }
                }}
              >
                <span style={{ fontSize: '17px', width: '22px', textAlign: 'center', flexShrink: 0 }}>{link.icon}</span>
                <span style={{ flex: 1 }}>{link.label}</span>
                {link.badge && (
                  <span style={{ background: '#ef4444', color: 'white', borderRadius: '50%', width: '20px', height: '20px', fontSize: '11px', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {link.badge}
                  </span>
                )}
                {active && (
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', flexShrink: 0 }} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom — Logout */}
        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          <button onClick={handleLogout} style={{
            width: '100%', padding: '11px', borderRadius: '10px',
            background: 'rgba(239,68,68,0.18)', color: '#fca5a5',
            border: '1px solid rgba(239,68,68,0.25)',
            fontWeight: '700', fontSize: '14px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.18)'; e.currentTarget.style.color = '#fca5a5'; }}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </>
  );
}