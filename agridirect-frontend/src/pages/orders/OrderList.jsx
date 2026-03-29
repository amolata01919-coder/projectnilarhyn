import { useState, useEffect } from 'react';
import { Link }                 from 'react-router-dom';
import { orderService }         from '../../services/orderService';

export default function OrderList() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    orderService.getAll().then((res) => setOrders(res.data.data || [])).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const statusConfig = {
    pending:   { color: '#b45309', bg: '#fef9c3', label: '⏳ Pending' },
    confirmed: { color: '#2563eb', bg: '#dbeafe', label: '✅ Confirmed' },
    shipped:   { color: '#7c3aed', bg: '#f5f3ff', label: '🚚 Shipped' },
    delivered: { color: '#16a34a', bg: '#dcfce7', label: '📦 Delivered' },
    cancelled: { color: '#dc2626', bg: '#fee2e2', label: '❌ Cancelled' },
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center', color: '#9ca3af' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>📦</div>
        <p style={{ fontSize: '18px', fontWeight: '600' }}>Loading orders...</p>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
        padding: '32px 40px', color: 'white'
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '900', margin: '0 0 4px' }}>📦 My Orders</h1>
          <p style={{ opacity: 0.85, fontSize: '14px', margin: 0 }}>Track and manage all your orders</p>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px' }}>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '28px' }}>
          {[
            { label: 'All Orders', value: orders.length, color: '#374151', bg: '#f3f4f6' },
            { label: 'Pending',    value: orders.filter(o => o.status === 'pending').length,   color: '#b45309', bg: '#fef9c3' },
            { label: 'Shipped',    value: orders.filter(o => o.status === 'shipped').length,   color: '#7c3aed', bg: '#f5f3ff' },
            { label: 'Delivered',  value: orders.filter(o => o.status === 'delivered').length, color: '#16a34a', bg: '#dcfce7' },
            { label: 'Cancelled',  value: orders.filter(o => o.status === 'cancelled').length, color: '#dc2626', bg: '#fee2e2' },
          ].map(s => (
            <div key={s.label} style={{
              background: s.bg, borderRadius: '12px', padding: '14px',
              textAlign: 'center', cursor: 'pointer',
              border: `2px solid ${filter === s.label.toLowerCase() || (s.label === 'All Orders' && filter === 'all') ? s.color : 'transparent'}`,
            }}
              onClick={() => setFilter(s.label === 'All Orders' ? 'all' : s.label.toLowerCase())}
            >
              <div style={{ fontSize: '22px', fontWeight: '800', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '11px', color: '#6b7280', fontWeight: '600', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Orders */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>📭</div>
            <p style={{ fontSize: '18px', fontWeight: '600' }}>No orders found.</p>
            <Link to="/products" style={{ color: '#2563eb', fontWeight: '700', textDecoration: 'none', marginTop: '8px', display: 'block' }}>
              Browse Products →
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map((o) => {
              const s = statusConfig[o.status] || { color: '#374151', bg: '#f3f4f6', label: o.status };
              return (
                <div key={o.id} style={{
                  background: 'white', borderRadius: '16px',
                  padding: '20px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  border: '1px solid #e5e7eb', display: 'flex',
                  alignItems: 'center', justifyContent: 'space-between',
                  gap: '16px', flexWrap: 'wrap'
                }}>
                  {/* Left */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '12px',
                      background: s.bg, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: '22px', flexShrink: 0
                    }}>
                      📦
                    </div>
                    <div>
                      <div style={{ fontWeight: '800', color: '#111827', fontSize: '16px' }}>
                        Order <span style={{ fontFamily: 'monospace' }}>#{o.id}</span>
                      </div>
                      <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
                        {o.items?.length || 0} item(s) ·{' '}
                        <span style={{ color: '#16a34a', fontWeight: '700' }}>₱{o.total_amount}</span>
                        {' '}· {o.payment_method?.toUpperCase()}
                      </div>
                      <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
                        📍 {o.delivery_address || 'No address'}
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '6px 14px', borderRadius: '20px',
                        fontSize: '12px', fontWeight: '800',
                        background: s.bg, color: s.color,
                        marginBottom: '4px'
                      }}>
                        {s.label}
                      </span>
                      <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                        {new Date(o.created_at).toLocaleDateString('en-PH', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </div>
                    </div>
                    <Link to={`/orders/${o.id}`} style={{
                      background: 'linear-gradient(135deg, #2563eb, #1e3a5f)',
                      color: 'white', textDecoration: 'none',
                      padding: '10px 20px', borderRadius: '10px',
                      fontWeight: '700', fontSize: '13px',
                      boxShadow: '0 4px 12px rgba(37,99,235,0.3)'
                    }}>
                      View →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}