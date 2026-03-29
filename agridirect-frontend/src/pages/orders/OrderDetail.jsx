import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { orderService } from '../../services/orderService';
import { useAuth }      from '../../context/AuthContext';

const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];

const statusConfig = {
  pending:   { color: '#b45309', bg: '#fef9c3', icon: '⏳' },
  confirmed: { color: '#2563eb', bg: '#dbeafe', icon: '✅' },
  shipped:   { color: '#7c3aed', bg: '#f5f3ff', icon: '🚚' },
  delivered: { color: '#16a34a', bg: '#dcfce7', icon: '📦' },
  cancelled: { color: '#dc2626', bg: '#fee2e2', icon: '❌' },
};

export default function OrderDetail() {
  const { id }      = useParams();
  const { user }    = useAuth();
  const navigate    = useNavigate();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getById(id).then((res) => setOrder(res.data)).finally(() => setLoading(false));
  }, [id]);

  const handleStatusUpdate = async (status) => {
    await orderService.updateStatus(id, status);
    setOrder({ ...order, status });
  };

  const dashPath =
    user?.role === 'farmer' ? '/farmer/orders' :
    user?.role === 'admin'  ? '/orders'         : '/buyer/orders';

  const rc = {
    farmer: { grad: 'linear-gradient(135deg, #14532d, #16a34a)', color: '#16a34a' },
    buyer:  { grad: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#2563eb' },
    admin:  { grad: 'linear-gradient(135deg, #1e1b4b, #4f46e5)', color: '#4f46e5' },
  }[user?.role] || { grad: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#2563eb' };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>📦</div>
        <p style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>Loading order...</p>
      </div>
    </div>
  );

  if (!order) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>❌</div>
        <p style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>Order not found.</p>
        <button onClick={() => navigate(dashPath)} style={{ marginTop: '16px', background: 'white', color: '#374151', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>
          ← Back
        </button>
      </div>
    </div>
  );

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const sc = statusConfig[order.status] || { color: '#374151', bg: '#f3f4f6', icon: '📦' };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', padding: '24px' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ background: rc.grad, borderRadius: '20px', padding: '24px 28px', color: 'white', marginBottom: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button onClick={() => navigate(dashPath)} style={{
                background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
                color: 'white', padding: '8px 16px', borderRadius: '8px',
                cursor: 'pointer', fontWeight: '700', fontSize: '14px'
              }}>← Back</button>
              <div>
                <h1 style={{ fontSize: '22px', fontWeight: '900', margin: 0 }}>
                  Order <span style={{ fontFamily: 'monospace' }}>#{order.id}</span>
                </h1>
                <p style={{ margin: '3px 0 0', opacity: 0.8, fontSize: '13px' }}>
                  Placed on {new Date(order.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <span style={{
              background: sc.bg, color: sc.color,
              padding: '8px 18px', borderRadius: '20px',
              fontSize: '14px', fontWeight: '800', textTransform: 'capitalize'
            }}>
              {sc.icon} {order.status}
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>

          {/* Order Progress */}
          {order.status !== 'cancelled' && (
            <div style={{ gridColumn: '1 / -1', background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <h2 style={{ margin: '0 0 20px', fontSize: '15px', fontWeight: '800', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                📍 Order Progress
              </h2>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {STATUS_STEPS.map((step, i) => {
                  const done    = i <= currentStep;
                  const current = i === currentStep;
                  return (
                    <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < STATUS_STEPS.length - 1 ? 1 : 'none' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                        <div style={{
                          width: '40px', height: '40px', borderRadius: '50%',
                          background: done ? rc.grad : '#e5e7eb',
                          color: done ? 'white' : '#9ca3af',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '16px', fontWeight: '800',
                          boxShadow: current ? `0 0 0 4px ${rc.color}33` : 'none',
                          transition: 'all 0.3s',
                        }}>
                          {done ? statusConfig[step]?.icon || (i + 1) : i + 1}
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: done ? '800' : '500', color: done ? rc.color : '#9ca3af', textTransform: 'capitalize', textAlign: 'center' }}>
                          {step}
                        </div>
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div style={{ flex: 1, height: '3px', margin: '0 8px 20px', background: i < currentStep ? rc.color : '#e5e7eb', borderRadius: '2px', transition: 'background 0.3s' }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Farmer action buttons */}
              {user?.role === 'farmer' && (
                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {order.status === 'pending' && (
                    <>
                      <button onClick={() => handleStatusUpdate('confirmed')} style={{ padding: '9px 20px', borderRadius: '10px', border: 'none', background: '#dbeafe', color: '#2563eb', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                        ✅ Confirm Order
                      </button>
                      <button onClick={() => handleStatusUpdate('cancelled')} style={{ padding: '9px 20px', borderRadius: '10px', border: 'none', background: '#fee2e2', color: '#dc2626', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                        ❌ Cancel Order
                      </button>
                    </>
                  )}
                  {order.status === 'confirmed' && (
                    <button onClick={() => handleStatusUpdate('shipped')} style={{ padding: '9px 20px', borderRadius: '10px', border: 'none', background: '#f5f3ff', color: '#7c3aed', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                      🚚 Mark as Shipped
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button onClick={() => handleStatusUpdate('delivered')} style={{ padding: '9px 20px', borderRadius: '10px', border: 'none', background: '#dcfce7', color: '#16a34a', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                      📦 Mark as Delivered
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Items Ordered */}
          <div style={{ gridColumn: '1 / -1', background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: '800', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              🛒 Items Ordered
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {order.items?.map((item) => (
                <div key={item.id} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '14px', borderRadius: '12px',
                  background: 'rgba(248,250,252,0.8)', border: '1px solid #e5e7eb'
                }}>
                  {item.product?.image ? (
                    <img src={`http://127.0.0.1:8000/storage/${item.product.image}`} alt={item.product?.name}
                      style={{ width: '56px', height: '56px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: '56px', height: '56px', borderRadius: '10px', background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: 0 }}>🥦</div>
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '800', color: '#111827', fontSize: '15px' }}>{item.product?.name}</div>
                    <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '3px' }}>
                      ₱{item.unit_price} × {item.quantity} {item.product?.unit}
                    </div>
                    {item.product?.farmer && (
                      <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
                        🌾 Farmer: {item.product.farmer.name}
                      </div>
                    )}
                  </div>
                  <div style={{ fontWeight: '900', color: '#16a34a', fontSize: '16px', flexShrink: 0 }}>
                    ₱{item.subtotal}
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '2px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '16px', fontWeight: '800', color: '#374151' }}>Total Amount</span>
              <span style={{ fontSize: '24px', fontWeight: '900', color: '#16a34a' }}>₱{order.total_amount}</span>
            </div>
          </div>

          {/* Delivery Info */}
          <div style={{ background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: '800', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              📍 Delivery Info
            </h2>
            {[
              { icon: '📍', label: 'Address',        value: order.delivery_address },
              { icon: '💳', label: 'Payment',        value: order.payment_method?.toUpperCase() },
              { icon: '💰', label: 'Payment Status', value: order.payment_status },
              { icon: '📝', label: 'Notes',          value: order.notes || 'None' },
            ].map(info => (
              <div key={info.label} style={{ display: 'flex', gap: '12px', marginBottom: '12px', padding: '10px 14px', background: 'rgba(248,250,252,0.8)', borderRadius: '10px', border: '1px solid #e5e7eb' }}>
                <span style={{ fontSize: '16px', flexShrink: 0 }}>{info.icon}</span>
                <div>
                  <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '700', textTransform: 'uppercase', marginBottom: '2px' }}>{info.label}</div>
                  <div style={{ fontSize: '14px', color: '#374151', fontWeight: '600' }}>{info.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Buyer / Farmer Info */}
          <div style={{ background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: '800', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {user?.role === 'buyer' ? '🌾 Farmer Info' : '🛒 Buyer Info'}
            </h2>
            {user?.role === 'buyer' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {order.items?.map(item => item.product?.farmer).filter((f, i, arr) => f && arr.findIndex(x => x?.id === f?.id) === i).map(farmer => (
                  <div key={farmer.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', background: 'rgba(248,250,252,0.8)', borderRadius: '10px', border: '1px solid #e5e7eb' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>🌾</div>
                    <div>
                      <div style={{ fontWeight: '800', color: '#111827', fontSize: '14px' }}>{farmer.name}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>📍 {farmer.address || 'N/A'}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>📱 {farmer.phone || 'N/A'}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', background: 'rgba(248,250,252,0.8)', borderRadius: '10px', border: '1px solid #e5e7eb' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>🛒</div>
                <div>
                  <div style={{ fontWeight: '800', color: '#111827', fontSize: '14px' }}>{order.buyer?.name}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>📧 {order.buyer?.email}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>📱 {order.buyer?.phone || 'N/A'}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}