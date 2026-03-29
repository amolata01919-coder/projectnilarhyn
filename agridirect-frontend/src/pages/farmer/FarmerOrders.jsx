import { useState, useEffect } from 'react';
import { useNavigate }         from 'react-router-dom';
import { orderService }        from '../../services/orderService';

export default function FarmerOrders() {
  const navigate = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    orderService.getAll()
      .then(res => setOrders(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusUpdate = async (orderId, status) => {
    await orderService.updateStatus(orderId, status);
    setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const statusConfig = {
    pending:   { color: '#b45309', bg: '#fef9c3' },
    confirmed: { color: '#2563eb', bg: '#dbeafe' },
    shipped:   { color: '#7c3aed', bg: '#f5f3ff' },
    delivered: { color: '#16a34a', bg: '#dcfce7' },
    cancelled: { color: '#dc2626', bg: '#fee2e2' },
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #14532d, #16a34a)', padding: '28px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/dashboard/farmer')} style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
            padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
          }}>← Back</button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>📦 Incoming Orders</h1>
            <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>{orders.length} total order(s)</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '28px 20px' }}>
        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '8px 18px', borderRadius: '20px', border: 'none',
                background: filter === f ? '#16a34a' : 'white',
                color: filter === f ? 'white' : '#6b7280',
                fontWeight: '700', fontSize: '13px', cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                textTransform: 'capitalize'
              }}>
              {f === 'all' ? `All (${orders.length})` : `${f} (${orders.filter(o => o.status === f).length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>📦</div>
            <p>Loading orders...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>📭</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>No orders found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map(o => {
              const s = statusConfig[o.status] || { color: '#374151', bg: '#f3f4f6' };
              return (
                <div key={o.id} style={{
                  background: 'white', borderRadius: '16px', padding: '20px 24px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '16px', color: '#111827' }}>
                        Order <span style={{ fontFamily: 'monospace' }}>#{o.id}</span>
                      </div>
                      <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
                        Buyer: <strong>{o.buyer?.name || 'N/A'}</strong> · ₱{o.total_amount} · {o.payment_method?.toUpperCase()}
                      </div>
                      <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
                        📍 {o.delivery_address} · {new Date(o.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </div>

                      {/* Order Items */}
                      <div style={{ marginTop: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {o.items?.map(item => (
                          <span key={item.id} style={{
                            background: '#f0fdf4', color: '#16a34a', fontSize: '12px',
                            fontWeight: '700', padding: '4px 10px', borderRadius: '20px'
                          }}>
                            {item.product?.name} × {item.quantity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <span style={{
                        padding: '6px 14px', borderRadius: '20px',
                        fontSize: '12px', fontWeight: '800',
                        background: s.bg, color: s.color, textTransform: 'capitalize'
                      }}>{o.status}</span>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {o.status === 'pending' && (
                          <>
                            <button onClick={() => handleStatusUpdate(o.id, 'confirmed')} style={{
                              padding: '7px 14px', borderRadius: '8px', border: 'none',
                              background: '#dbeafe', color: '#2563eb',
                              fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                            }}>✅ Confirm</button>
                            <button onClick={() => handleStatusUpdate(o.id, 'cancelled')} style={{
                              padding: '7px 14px', borderRadius: '8px', border: 'none',
                              background: '#fee2e2', color: '#dc2626',
                              fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                            }}>❌ Cancel</button>
                          </>
                        )}
                        {o.status === 'confirmed' && (
                          <button onClick={() => handleStatusUpdate(o.id, 'shipped')} style={{
                            padding: '7px 14px', borderRadius: '8px', border: 'none',
                            background: '#f5f3ff', color: '#7c3aed',
                            fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                          }}>🚚 Mark Shipped</button>
                        )}
                        {o.status === 'shipped' && (
                          <button onClick={() => handleStatusUpdate(o.id, 'delivered')} style={{
                            padding: '7px 14px', borderRadius: '8px', border: 'none',
                            background: '#dcfce7', color: '#16a34a',
                            fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                          }}>📦 Mark Delivered</button>
                        )}
                      </div>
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