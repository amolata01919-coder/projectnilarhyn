import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { orderService }   from '../../services/orderService';
import { useAuth }        from '../../context/AuthContext';

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([productService.getMyProducts(), orderService.getAll()])
      .then(([pRes, oRes]) => {
        setProducts(pRes.data.data || []);
        setOrders(oRes.data.data   || []);
      }).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontSize: '18px', color: '#6b7280', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🌾</div>
        <p>Loading dashboard...</p>
      </div>
    </div>
  );

  const stats = [
    { label: 'My Products',    value: products.length,                                          icon: '🥦', color: '#16a34a', bg: '#f0fdf4' },
    { label: 'Total Orders',   value: orders.length,                                            icon: '📦', color: '#2563eb', bg: '#eff6ff' },
    { label: 'Pending Orders', value: orders.filter(o => o.status === 'pending').length,        icon: '⏳', color: '#d97706', bg: '#fffbeb' },
    { label: 'Delivered',      value: orders.filter(o => o.status === 'delivered').length,      icon: '✅', color: '#059669', bg: '#ecfdf5' },
  ];

  const quickLinks = [
    { icon: '🥦', label: 'My Products',   desc: 'View, manage and delete your listed products.',    to: '/farmer/products', color: '#16a34a', bg: '#f0fdf4' },
    { icon: '📦', label: 'Incoming Orders', desc: 'View and update orders placed by buyers.',        to: '/farmer/orders',   color: '#2563eb', bg: '#eff6ff' },
    { icon: '🌱', label: 'Add Product',   desc: 'List a new product on the AgriDirect marketplace.', to: '/products/add',    color: '#7c3aed', bg: '#f5f3ff' },
  ];

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #14532d, #16a34a)', padding: '32px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', margin: 0 }}>🌾 Farmer Dashboard</h1>
            <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '15px' }}>Welcome back, {user.name}!</p>
          </div>
          <Link to="/products/add" style={{
            background: 'white', color: '#16a34a', padding: '12px 24px',
            borderRadius: '12px', fontWeight: '700', textDecoration: 'none',
            fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            + Add Product
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px' }}>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {stats.map(s => (
            <div key={s.label} style={{
              background: s.bg, borderRadius: '16px', padding: '24px',
              border: `1px solid ${s.color}22`, textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>{s.icon}</div>
              <div style={{ fontSize: '30px', fontWeight: '800', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px', fontWeight: '600' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Section Title */}
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#111827', marginBottom: '16px' }}>
          Quick Access
        </h2>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {quickLinks.map(item => (
            <Link key={item.label} to={item.to} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white', borderRadius: '16px', padding: '28px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
                border: '2px solid transparent', transition: 'all 0.2s',
                cursor: 'pointer', height: '100%'
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', marginBottom: '14px' }}>
                  {item.icon}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#111827', marginBottom: '6px' }}>{item.label}</div>
                <div style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.5 }}>{item.desc}</div>
                <div style={{ marginTop: '14px', fontSize: '13px', fontWeight: '700', color: item.color }}>
                  Go to {item.label} →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Orders Preview */}
        <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#111827' }}>📦 Recent Orders</h2>
            <Link to="/farmer/orders" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none', fontSize: '13px' }}>
              View All →
            </Link>
          </div>
          {orders.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>📭</div>
              <p style={{ margin: 0 }}>No orders yet.</p>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                  {['Order #', 'Buyer', 'Amount', 'Status'].map(h => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', color: '#6b7280', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o, i) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '12px 20px', fontFamily: 'monospace', fontWeight: '700', color: '#374151' }}>#{o.id}</td>
                    <td style={{ padding: '12px 20px', color: '#374151' }}>{o.buyer?.name}</td>
                    <td style={{ padding: '12px 20px', color: '#16a34a', fontWeight: '700' }}>₱{o.total_amount}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                        background: o.status === 'delivered' ? '#dcfce7' : o.status === 'pending' ? '#fef9c3' : o.status === 'cancelled' ? '#fee2e2' : '#dbeafe',
                        color: o.status === 'delivered' ? '#16a34a' : o.status === 'pending' ? '#b45309' : o.status === 'cancelled' ? '#dc2626' : '#2563eb'
                      }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Recent Products Preview */}
        <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginTop: '20px' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#111827' }}>🥦 My Products</h2>
            <Link to="/farmer/products" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none', fontSize: '13px' }}>
              View All →
            </Link>
          </div>
          {products.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌱</div>
              <p style={{ margin: 0 }}>No products yet. <Link to="/products/add" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none' }}>Add one!</Link></p>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                  {['Product', 'Price', 'Stock', 'Status'].map(h => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', color: '#6b7280', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '12px 20px', fontWeight: '600', color: '#111827' }}>{p.name}</td>
                    <td style={{ padding: '12px 20px', color: '#16a34a', fontWeight: '700' }}>₱{p.price}/{p.unit}</td>
                    <td style={{ padding: '12px 20px', color: '#374151' }}>{p.stock}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                        background: p.is_available ? '#dcfce7' : '#f3f4f6',
                        color: p.is_available ? '#16a34a' : '#6b7280'
                      }}>
                        {p.is_available ? '● Available' : '● Unavailable'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}