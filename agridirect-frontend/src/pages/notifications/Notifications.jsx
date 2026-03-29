import { useState, useEffect } from 'react';
import { useNavigate, Link }   from 'react-router-dom';
import { useAuth }             from '../../context/AuthContext';
import { notificationService } from '../../services/notificationService';

export default function Notifications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [pending, setPending]             = useState([]);
  const [loading, setLoading]             = useState(true);
  const [activeTab, setActiveTab]         = useState('all');

  const dashPath =
    user?.role === 'farmer' ? '/dashboard/farmer' :
    user?.role === 'admin'  ? '/dashboard/admin'  : '/dashboard/buyer';

  const rc = user?.role === 'farmer'
    ? { grad: 'linear-gradient(135deg, #14532d, #16a34a)', color: '#16a34a' }
    : user?.role === 'admin'
    ? { grad: 'linear-gradient(135deg, #1e1b4b, #4f46e5)', color: '#4f46e5' }
    : { grad: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#2563eb' };

  const typeConfig = {
    order_placed:     { icon: '🛒', color: '#2563eb', bg: '#dbeafe' },
    order_confirmed:  { icon: '✅', color: '#16a34a', bg: '#dcfce7' },
    order_shipped:    { icon: '🚚', color: '#7c3aed', bg: '#f5f3ff' },
    order_delivered:  { icon: '📦', color: '#059669', bg: '#ecfdf5' },
    order_cancelled:  { icon: '❌', color: '#dc2626', bg: '#fee2e2' },
    new_user:         { icon: '👤', color: '#d97706', bg: '#fffbeb' },
    account_approved: { icon: '✅', color: '#16a34a', bg: '#dcfce7' },
    account_rejected: { icon: '❌', color: '#dc2626', bg: '#fee2e2' },
  };

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const nRes = await notificationService.getAll();
      setNotifications(nRes.data || []);
      if (user?.role === 'admin') {
        const pRes = await notificationService.getPending();
        setPending(pRes.data || []);
      }
    } catch (_) {}
    finally { setLoading(false); }
  };

  const handleMarkRead = async (id) => {
    await notificationService.markRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
  };

  const handleMarkAllRead = async () => {
    await notificationService.markAllRead();
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const handleDelete = async (id) => {
    await notificationService.delete(id);
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleApprove = async (userId) => {
    await notificationService.approve(userId);
    setPending(prev => prev.filter(u => u.id !== userId));
    fetchData();
  };

  const handleReject = async (userId) => {
    if (!confirm('Reject and delete this user?')) return;
    await notificationService.reject(userId);
    setPending(prev => prev.filter(u => u.id !== userId));
    fetchData();
  };

  const unread      = notifications.filter(n => !n.is_read).length;
  const displayList = activeTab === 'unread'
    ? notifications.filter(n => !n.is_read)
    : notifications;

  const renderNotificationCard = (n) => {
    const tc = typeConfig[n.type] || { icon: '🔔', color: '#6b7280', bg: '#f3f4f6' };
    return (
      <div key={n.id} style={{
        background: n.is_read ? 'white' : '#fefce8',
        borderRadius: '14px', padding: '16px 20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        border: n.is_read ? '1px solid #e5e7eb' : '1px solid #fde047',
        display: 'flex', alignItems: 'flex-start', gap: '14px',
      }}>
        <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: tc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
          {tc.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
            <div style={{ fontWeight: '800', color: '#111827', fontSize: '14px' }}>{n.title}</div>
            {!n.is_read && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', flexShrink: 0, marginTop: '4px' }} />}
          </div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px', lineHeight: 1.6 }}>{n.message}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '6px' }}>
            {new Date(n.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
            {n.data?.order_id && (
              <Link to={`/orders/${n.data.order_id}`} onClick={() => handleMarkRead(n.id)}
                style={{ padding: '5px 12px', borderRadius: '8px', background: tc.bg, color: tc.color, fontWeight: '700', fontSize: '12px', textDecoration: 'none' }}>
                View Order →
              </Link>
            )}
            {!n.is_read && (
              <button onClick={() => handleMarkRead(n.id)} style={{ padding: '5px 12px', borderRadius: '8px', background: '#f3f4f6', color: '#6b7280', border: 'none', fontWeight: '700', fontSize: '12px', cursor: 'pointer' }}>
                ✓ Mark Read
              </button>
            )}
            <button onClick={() => handleDelete(n.id)} style={{ padding: '5px 12px', borderRadius: '8px', background: '#fef2f2', color: '#ef4444', border: 'none', fontWeight: '700', fontSize: '12px', cursor: 'pointer' }}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPendingCard = (u) => (
    <div key={u.id} style={{
      background: 'white', borderRadius: '16px', padding: '20px 24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: '16px', flexWrap: 'wrap', border: '1px solid #e5e7eb'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: u.role === 'farmer' ? '#f0fdf4' : '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: 0, border: '2px solid #e5e7eb' }}>
          {u.role === 'farmer' ? '🌾' : '🛒'}
        </div>
        <div>
          <div style={{ fontWeight: '800', color: '#111827', fontSize: '16px' }}>{u.name}</div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>{u.email}</div>
          <div style={{ marginTop: '6px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: u.role === 'farmer' ? '#f0fdf4' : '#eff6ff', color: u.role === 'farmer' ? '#16a34a' : '#2563eb', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', textTransform: 'capitalize' }}>
              {u.role === 'farmer' ? '🌾' : '🛒'} {u.role}
            </span>
            {u.phone   && <span style={{ fontSize: '12px', color: '#9ca3af' }}>📱 {u.phone}</span>}
            {u.address && <span style={{ fontSize: '12px', color: '#9ca3af' }}>📍 {u.address}</span>}
          </div>
          <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>
            Registered: {new Date(u.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
        <button onClick={() => handleApprove(u.id)} style={{ padding: '10px 22px', borderRadius: '10px', border: 'none', background: '#dcfce7', color: '#16a34a', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
          ✅ Approve
        </button>
        <button onClick={() => handleReject(u.id)} style={{ padding: '10px 22px', borderRadius: '10px', border: 'none', background: '#fee2e2', color: '#dc2626', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
          ❌ Reject
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: rc.grad, padding: '24px 40px', color: 'white' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => navigate(dashPath)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700' }}>
              ← Back
            </button>
            <div>
              <h1 style={{ fontSize: '22px', fontWeight: '800', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                🔔 Notifications
                {unread > 0 && (
                  <span style={{ background: '#ef4444', color: 'white', borderRadius: '20px', padding: '2px 10px', fontSize: '13px', fontWeight: '800' }}>
                    {unread}
                  </span>
                )}
              </h1>
              <p style={{ margin: '3px 0 0', opacity: 0.8, fontSize: '13px' }}>Stay updated with your latest activity</p>
            </div>
          </div>
          {unread > 0 && (
            <button onClick={handleMarkAllRead} style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px' }}>
              ✓ Mark All Read
            </button>
          )}
        </div>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '28px 20px' }}>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button onClick={() => setActiveTab('all')}
            style={{ padding: '9px 18px', borderRadius: '20px', border: 'none', background: activeTab === 'all' ? rc.color : 'white', color: activeTab === 'all' ? 'white' : '#6b7280', fontWeight: '700', fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            All ({notifications.length})
          </button>
          <button onClick={() => setActiveTab('unread')}
            style={{ padding: '9px 18px', borderRadius: '20px', border: 'none', background: activeTab === 'unread' ? rc.color : 'white', color: activeTab === 'unread' ? 'white' : '#6b7280', fontWeight: '700', fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            Unread ({unread})
          </button>
          {user?.role === 'admin' && (
            <button onClick={() => setActiveTab('pending')}
              style={{ padding: '9px 18px', borderRadius: '20px', border: 'none', background: activeTab === 'pending' ? rc.color : 'white', color: activeTab === 'pending' ? 'white' : '#6b7280', fontWeight: '700', fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              👤 Pending Users ({pending.length})
            </button>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔔</div>
            <p style={{ fontWeight: '600' }}>Loading notifications...</p>
          </div>
        )}

        {/* Pending Users Tab */}
        {!loading && activeTab === 'pending' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pending.length === 0 ? (
              <div style={{ background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', color: '#9ca3af', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
                <p style={{ fontWeight: '600', fontSize: '16px' }}>No pending users.</p>
              </div>
            ) : (
              pending.map(u => renderPendingCard(u))
            )}
          </div>
        )}

        {/* Notifications Tab */}
        {!loading && activeTab !== 'pending' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {displayList.length === 0 ? (
              <div style={{ background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', color: '#9ca3af', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔔</div>
                <p style={{ fontWeight: '600', fontSize: '16px' }}>No notifications yet.</p>
              </div>
            ) : (
              displayList.map(n => renderNotificationCard(n))
            )}
          </div>
        )}

      </div>
    </div>
  );
}