import { useState, useEffect } from 'react';
import { Link, useNavigate }   from 'react-router-dom';
import { orderService }        from '../../services/orderService';

export default function BuyerOrders() {
  const navigate = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    orderService.getAll()
      .then(res => setOrders(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const statusConfig = {
    pending:   { color: '#b45309', bg: '#fef9c3', icon: '⏳' },
    confirmed: { color: '#2563eb', bg: '#dbeafe', icon: '✅' },
    shipped:   { color: '#7c3aed', bg: '#f5f3ff', icon: '🚚' },
    delivered: { color: '#16a34a', bg: '#dcfce7', icon: '📦' },
    cancelled: { color: '#dc2626', bg: '#fee2e2', icon: '❌' },
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', padding: '28px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/dashboard/buyer')} style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
            padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
          }}>← Back</button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>📦 My Orders</h1>
            <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>{orders.length} total order(s)</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '28px 20px' }}>
        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '8px 18px', borderRadius: '20px', border: 'none',
                background: filter === f ? '#2563eb' : 'white',
                color: filter === f ? 'white' : '#6b7280',
                fontWeight: '700', fontSize: '13px', cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)', textTransform: 'capitalize'
              }}>
              {f === 'all' ? `All (${orders.length})` : `${f} (${orders.filter(o => o.status === f).length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>📦</div><p>Loading orders...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>📭</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>No orders found.</p>
            <Link to="/buyer/products" style={{ color: '#2563eb', fontWeight: '700', textDecoration: 'none' }}>Start shopping!</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map(o => {
              const s = statusConfig[o.status] || { color: '#374151', bg: '#f3f4f6', icon: '📦' };
              return (
                <div key={o.id} style={{
                  background: 'white', borderRadius: '16px', padding: '20px 24px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                        {s.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: '800', color: '#111827', fontSize: '15px' }}>
                          Order <span style={{ fontFamily: 'monospace' }}>#{o.id}</span>
                        </div>
                        <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
                          <span style={{ color: '#16a34a', fontWeight: '700' }}>₱{o.total_amount}</span>
                          {' '}· {o.payment_method?.toUpperCase()} · {o.items?.length || 0} item(s)
                        </div>
                        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
                          📍 {o.delivery_address} · {new Date(o.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '800', background: s.bg, color: s.color, textTransform: 'capitalize' }}>
                        {s.icon} {o.status}
                      </span>
                      <Link to={`/orders/${o.id}`} style={{
                        background: 'linear-gradient(135deg, #2563eb, #1e3a5f)',
                        color: 'white', textDecoration: 'none',
                        padding: '9px 18px', borderRadius: '10px',
                        fontWeight: '700', fontSize: '13px'
                      }}>View →</Link>
                    </div>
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