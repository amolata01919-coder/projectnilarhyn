import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  .bd * { box-sizing: border-box; margin: 0; padding: 0; }

  .bd {
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    background: #071a0c;
    position: relative;
  }

  .bd-bg {
    position: fixed;
    inset: 0;
    background-image: url('/farm-bg.webp');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    z-index: 0;
  }
  .bd-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(160deg,
      rgba(4,24,10,0.88) 0%,
      rgba(8,36,16,0.78) 45%,
      rgba(12,48,22,0.84) 100%
    );
  }

  .bd-content { position: relative; z-index: 1; }

  .bd-header {
    background: rgba(0,0,0,0.3);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    padding: 0 40px;
    height: 68px;
    display: flex;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .bd-header-inner {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }
  .bd-brand { display: flex; align-items: center; gap: 12px; }
  .bd-brand-icon {
    width: 42px; height: 42px;
    border-radius: 12px;
    background: linear-gradient(135deg, #4ade80, #15803d);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    box-shadow: 0 0 20px rgba(74,222,128,0.35);
    flex-shrink: 0;
  }
  .bd-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 800; color: #fff; letter-spacing: -0.02em;
  }
  .bd-brand-role {
    font-size: 11px; color: rgba(255,255,255,0.4);
    font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  }
  .bd-nav-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #4ade80, #15803d);
    color: #fff; padding: 10px 22px; border-radius: 50px;
    font-weight: 700; font-size: 13px; text-decoration: none;
    letter-spacing: 0.02em;
    box-shadow: 0 4px 18px rgba(74,222,128,0.3);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .bd-nav-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(74,222,128,0.45); }

  .bd-main { max-width: 1200px; margin: 0 auto; padding: 36px 24px 64px; }

  .bd-welcome {
    border-radius: 24px; padding: 32px 36px; margin-bottom: 28px;
    display: flex; justify-content: space-between; align-items: center;
    gap: 24px; flex-wrap: wrap;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    position: relative; overflow: hidden;
  }
  .bd-welcome::before {
    content: '🌾'; position: absolute; right: -10px; bottom: -20px;
    font-size: 130px; opacity: 0.05; pointer-events: none; transform: rotate(-15deg);
  }
  .bd-welcome-greeting {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px, 3.5vw, 36px); font-weight: 800; color: #fff; line-height: 1.15;
  }
  .bd-welcome-greeting em { color: #4ade80; font-style: normal; }
  .bd-welcome-sub { font-size: 14px; color: rgba(255,255,255,0.45); margin-top: 6px; }
  .bd-live-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.28);
    color: #86efac; padding: 10px 20px; border-radius: 50px;
    font-size: 13px; font-weight: 600; white-space: nowrap; flex-shrink: 0;
  }
  .live-dot {
    width: 8px; height: 8px; background: #4ade80; border-radius: 50%;
    animation: blink 1.6s ease-in-out infinite;
  }
  @keyframes blink {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.3; transform:scale(0.6); }
  }

  .bd-stats {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 32px;
  }
  .bd-stat {
    border-radius: 20px; padding: 24px 18px; text-align: center;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    transition: transform 0.25s, border-color 0.25s;
  }
  .bd-stat:hover { transform: translateY(-5px); border-color: rgba(255,255,255,0.2); }
  .bd-stat-emoji { font-size: 30px; margin-bottom: 10px; display: block; }
  .bd-stat-val {
    font-family: 'Playfair Display', serif;
    font-size: 38px; font-weight: 900; line-height: 1; margin-bottom: 6px;
  }
  .bd-stat-lbl {
    font-size: 11px; color: rgba(255,255,255,0.45);
    font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em;
  }

  .bd-section-head { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
  .bd-section-head h2 {
    font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700;
    color: rgba(255,255,255,0.85); white-space: nowrap;
  }
  .bd-section-head-line { flex: 1; height: 1px; background: rgba(255,255,255,0.08); }

  .bd-quick { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 32px; }
  .bd-quick-card {
    display: block; text-decoration: none; border-radius: 20px; padding: 26px 22px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    transition: transform 0.25s, border-color 0.25s, background 0.25s;
  }
  .bd-quick-card:hover { transform: translateY(-5px); border-color: rgba(74,222,128,0.35); background: rgba(74,222,128,0.06); }
  .bd-quick-card:hover .bd-quick-arrow { transform: translateX(5px); }
  .bd-quick-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.1);
  }
  .bd-quick-title { font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 6px; }
  .bd-quick-desc { font-size: 12px; color: rgba(255,255,255,0.4); line-height: 1.6; }
  .bd-quick-arrow {
    display: block; margin-top: 16px; font-size: 12px; font-weight: 700;
    color: #4ade80; transition: transform 0.2s;
  }

  .bd-orders {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: 24px; overflow: hidden;
  }
  .bd-orders-top {
    padding: 18px 26px; border-bottom: 1px solid rgba(255,255,255,0.07);
    display: flex; justify-content: space-between; align-items: center;
  }
  .bd-orders-top-title { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; color: #fff; }
  .bd-orders-link { font-size: 12px; font-weight: 700; color: #4ade80; text-decoration: none; opacity: 0.85; transition: opacity 0.2s; }
  .bd-orders-link:hover { opacity: 1; }

  .bd-order-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 15px 26px; border-bottom: 1px solid rgba(255,255,255,0.04);
    gap: 12px; flex-wrap: wrap; transition: background 0.15s;
  }
  .bd-order-row:last-child { border-bottom: none; }
  .bd-order-row:hover { background: rgba(255,255,255,0.03); }
  .bd-order-box {
    width: 42px; height: 42px; border-radius: 11px;
    background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.2);
    display: flex; align-items: center; justify-content: center; font-size: 17px; flex-shrink: 0;
  }
  .bd-order-id { font-size: 13px; font-weight: 700; color: #fff; }
  .bd-order-meta { font-size: 11px; color: rgba(255,255,255,0.38); margin-top: 2px; }
  .bd-order-meta b { color: #86efac; font-weight: 700; }

  .pill { display: inline-block; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; text-transform: capitalize; letter-spacing: 0.04em; }
  .pill-delivered { background: rgba(22,163,74,0.18); color: #86efac; border: 1px solid rgba(22,163,74,0.3); }
  .pill-pending   { background: rgba(217,119,6,0.18); color: #fcd34d; border: 1px solid rgba(217,119,6,0.3); }
  .pill-cancelled { background: rgba(220,38,38,0.18); color: #fca5a5; border: 1px solid rgba(220,38,38,0.3); }
  .pill-other     { background: rgba(37,99,235,0.18); color: #93c5fd; border: 1px solid rgba(37,99,235,0.3); }

  .bd-view-btn {
    font-size: 11px; font-weight: 700; color: #4ade80; text-decoration: none;
    padding: 5px 12px; border: 1px solid rgba(74,222,128,0.25); border-radius: 7px;
    transition: background 0.2s; white-space: nowrap;
  }
  .bd-view-btn:hover { background: rgba(74,222,128,0.1); }

  .bd-empty { padding: 56px 20px; text-align: center; color: rgba(255,255,255,0.3); }
  .bd-empty-icon { font-size: 44px; margin-bottom: 10px; }
  .bd-empty p { font-size: 14px; margin-bottom: 8px; }
  .bd-empty a { color: #4ade80; font-weight: 700; text-decoration: none; }

  .bd-loading {
    display: flex; justify-content: center; align-items: center;
    height: 100vh; background: #071a0c;
    font-family: 'DM Sans', sans-serif; color: rgba(255,255,255,0.4); position: relative;
  }
  .bd-spinner {
    width: 52px; height: 52px;
    border: 3px solid rgba(74,222,128,0.15); border-top-color: #4ade80;
    border-radius: 50%; animation: spin 0.85s linear infinite; margin: 0 auto 14px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  @media (max-width: 900px) {
    .bd-stats { grid-template-columns: repeat(2, 1fr); }
    .bd-quick { grid-template-columns: repeat(2, 1fr); }
    .bd-header { padding: 0 20px; }
    .bd-main { padding: 24px 16px 48px; }
    .bd-welcome { padding: 22px 20px; }
  }
  @media (max-width: 560px) {
    .bd-stats { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .bd-quick { grid-template-columns: 1fr; }
    .bd-welcome-greeting { font-size: 22px; }
    .bd-brand-name { font-size: 18px; }
  }
`;

export default function BuyerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getAll()
      .then((res) => setOrders(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <>
      <style>{css}</style>
      <div className="bd-loading">
        <div className="bd-bg" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="bd-spinner" />
          <p style={{ fontSize: '15px' }}>Loading your dashboard…</p>
        </div>
      </div>
    </>
  );

  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: '🛒', color: '#60a5fa' },
    { label: 'Delivered',    value: orders.filter(o => o.status === 'delivered').length, icon: '✅', color: '#4ade80' },
    { label: 'In Progress',  value: orders.filter(o => !['delivered','cancelled'].includes(o.status)).length, icon: '🚚', color: '#fbbf24' },
    { label: 'Cancelled',    value: orders.filter(o => o.status === 'cancelled').length, icon: '❌', color: '#f87171' },
  ];

  const quickLinks = [
    { icon: '🌿', label: 'Browse Products', desc: 'Fresh produce from local Filipino farmers.', to: '/buyer/products', bg: 'rgba(74,222,128,0.1)' },
    { icon: '📦', label: 'My Orders',        desc: 'Track and manage all your orders.',          to: '/buyer/orders',   bg: 'rgba(96,165,250,0.1)' },
    { icon: '🧺', label: 'Checkout',          desc: 'Review your cart and place a new order.',   to: '/checkout',       bg: 'rgba(251,191,36,0.1)' },
  ];

  const pillClass = (s) =>
    s === 'delivered' ? 'pill pill-delivered' :
    s === 'pending'   ? 'pill pill-pending' :
    s === 'cancelled' ? 'pill pill-cancelled' : 'pill pill-other';

  const activeCount = orders.filter(o => !['delivered','cancelled'].includes(o.status)).length;

  return (
    <>
      <style>{css}</style>
      <div className="bd">
        <div className="bd-bg" />
        <div className="bd-content">

          <header className="bd-header">
            <div className="bd-header-inner">
              <div className="bd-brand">
                <div className="bd-brand-icon">🌾</div>
                <div>
                  <div className="bd-brand-name">AgriDirect</div>
                  <div className="bd-brand-role">Buyer Portal</div>
                </div>
              </div>
              <Link to="/buyer/products" className="bd-nav-btn">🛒 Shop Now</Link>
            </div>
          </header>

          <main className="bd-main">

            <div className="bd-welcome">
              <div>
                <div className="bd-welcome-greeting">
                  {greet}, <em>{user.name?.split(' ')[0]}</em>! 👋
                </div>
                <div className="bd-welcome-sub">Here's your latest shopping activity.</div>
              </div>
              <div className="bd-live-badge">
                <span className="live-dot" />
                {activeCount} active order{activeCount !== 1 ? 's' : ''}
              </div>
            </div>

            <div className="bd-stats">
              {stats.map(s => (
                <div key={s.label} className="bd-stat">
                  <span className="bd-stat-emoji">{s.icon}</span>
                  <div className="bd-stat-val" style={{ color: s.color }}>{s.value}</div>
                  <div className="bd-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="bd-section-head">
              <h2>Quick Access</h2>
              <div className="bd-section-head-line" />
            </div>
            <div className="bd-quick">
              {quickLinks.map(item => (
                <Link key={item.label} to={item.to} className="bd-quick-card">
                  <div className="bd-quick-icon" style={{ background: item.bg }}>{item.icon}</div>
                  <div className="bd-quick-title">{item.label}</div>
                  <div className="bd-quick-desc">{item.desc}</div>
                  <span className="bd-quick-arrow">Go to {item.label} →</span>
                </Link>
              ))}
            </div>

            <div className="bd-section-head">
              <h2>Recent Orders</h2>
              <div className="bd-section-head-line" />
            </div>
            <div className="bd-orders">
              <div className="bd-orders-top">
                <span className="bd-orders-top-title">📦 Latest Activity</span>
                <Link to="/buyer/orders" className="bd-orders-link">View all →</Link>
              </div>
              {orders.length === 0 ? (
                <div className="bd-empty">
                  <div className="bd-empty-icon">🛍️</div>
                  <p>No orders yet.</p>
                  <Link to="/buyer/products">Start shopping!</Link>
                </div>
              ) : (
                orders.slice(0, 5).map((o) => (
                  <div key={o.id} className="bd-order-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '13px' }}>
                      <div className="bd-order-box">📦</div>
                      <div>
                        <div className="bd-order-id">Order #{o.id}</div>
                        <div className="bd-order-meta">
                          {o.items?.length || 0} item(s) · <b>₱{o.total_amount}</b> · {o.payment_method?.toUpperCase()}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span className={pillClass(o.status)}>{o.status}</span>
                      <Link to={`/orders/${o.id}`} className="bd-view-btn">View →</Link>
                    </div>
                  </div>
                ))
              )}
            </div>

          </main>
        </div>
      </div>
    </>
  );
}