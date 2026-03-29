import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  .ad * { box-sizing: border-box; margin: 0; padding: 0; }

  .ad {
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    background: #08090f;
    position: relative;
  }

  .ad-bg {
    position: fixed; inset: 0;
    background-image: url('/farm-bg.webp');
    background-size: cover; background-position: center; background-attachment: fixed;
    z-index: 0;
  }
  .ad-bg::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(160deg,
      rgba(8,9,18,0.90) 0%,
      rgba(20,15,45,0.82) 50%,
      rgba(10,25,15,0.88) 100%
    );
  }

  .ad-content { position: relative; z-index: 1; }

  .ad-header {
    background: rgba(0,0,0,0.35);
    backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    height: 68px; padding: 0 40px;
    display: flex; align-items: center;
    position: sticky; top: 0; z-index: 100;
  }
  .ad-header-inner {
    max-width: 1280px; width: 100%; margin: 0 auto;
    display: flex; justify-content: space-between; align-items: center; gap: 16px;
  }
  .ad-brand { display: flex; align-items: center; gap: 12px; }
  .ad-brand-icon {
    width: 42px; height: 42px; border-radius: 12px;
    background: linear-gradient(135deg, #a78bfa, #4f46e5);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; box-shadow: 0 0 20px rgba(167,139,250,0.35); flex-shrink: 0;
  }
  .ad-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 800; color: #fff; letter-spacing: -0.02em;
  }
  .ad-brand-role {
    font-size: 11px; color: rgba(255,255,255,0.4);
    font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  }
  .ad-header-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .ad-hbtn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 18px; border-radius: 50px;
    font-weight: 700; font-size: 13px; text-decoration: none;
    border: none; cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s; letter-spacing: 0.02em;
  }
  .ad-hbtn-ghost {
    background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
    color: rgba(255,255,255,0.75);
  }
  .ad-hbtn-ghost:hover { background: rgba(255,255,255,0.12); }
  .ad-hbtn-primary {
    background: linear-gradient(135deg, #a78bfa, #4f46e5); color: #fff;
    box-shadow: 0 4px 18px rgba(99,102,241,0.35);
  }
  .ad-hbtn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(99,102,241,0.5); }

  .ad-main { max-width: 1280px; margin: 0 auto; padding: 36px 24px 64px; }

  .ad-hero {
    background: rgba(255,255,255,0.05); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.09); border-radius: 24px; padding: 30px 34px;
    margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;
    gap: 20px; flex-wrap: wrap; position: relative; overflow: hidden;
  }
  .ad-hero::before {
    content: '👑'; position: absolute; right: -10px; bottom: -20px;
    font-size: 120px; opacity: 0.05; pointer-events: none;
  }
  .ad-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px, 3.5vw, 34px); font-weight: 800; color: #fff; line-height: 1.15;
  }
  .ad-hero-title em { color: #a78bfa; font-style: normal; }
  .ad-hero-sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 6px; }
  .ad-hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(167,139,250,0.12); border: 1px solid rgba(167,139,250,0.28);
    color: #c4b5fd; padding: 10px 20px; border-radius: 50px;
    font-size: 13px; font-weight: 600; white-space: nowrap; flex-shrink: 0;
  }
  .admin-dot {
    width: 8px; height: 8px; background: #a78bfa; border-radius: 50%;
    animation: blink2 1.6s ease-in-out infinite;
  }
  @keyframes blink2 {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.3; transform:scale(0.6); }
  }

  .ad-stats {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 28px;
  }
  .ad-stat {
    border-radius: 20px; padding: 24px 18px; text-align: center;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    transition: transform 0.25s, border-color 0.25s;
  }
  .ad-stat:hover { transform: translateY(-5px); border-color: rgba(255,255,255,0.18); }
  .ad-stat-emoji { font-size: 30px; margin-bottom: 10px; display: block; }
  .ad-stat-val {
    font-family: 'Playfair Display', serif;
    font-size: 38px; font-weight: 900; line-height: 1; margin-bottom: 6px;
  }
  .ad-stat-lbl {
    font-size: 11px; color: rgba(255,255,255,0.4);
    font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em;
  }

  .ad-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 22px; }
  .ad-tab {
    padding: 9px 20px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.5);
    font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .ad-tab:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
  .ad-tab.active {
    background: linear-gradient(135deg, #a78bfa, #4f46e5);
    border-color: transparent; color: #fff;
    box-shadow: 0 4px 14px rgba(99,102,241,0.35);
  }

  .ad-overview { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ad-ov-card {
    display: flex; align-items: center; gap: 18px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    border-radius: 20px; padding: 26px 24px;
    text-decoration: none; cursor: pointer;
    transition: transform 0.25s, border-color 0.25s, background 0.25s;
  }
  .ad-ov-card:hover { transform: translateY(-4px); border-color: rgba(167,139,250,0.35); background: rgba(167,139,250,0.06); }
  .ad-ov-icon { font-size: 38px; flex-shrink: 0; }
  .ad-ov-title { font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 5px; }
  .ad-ov-desc  { font-size: 12px; color: rgba(255,255,255,0.38); line-height: 1.6; }
  .ad-ov-arrow { font-size: 12px; font-weight: 700; color: #a78bfa; margin-top: 8px; display: block; }

  .ad-panel {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: 22px; overflow: hidden;
  }

  .ad-filter-row {
    display: flex; align-items: center; gap: 10px;
    padding: 16px 22px; border-bottom: 1px solid rgba(255,255,255,0.07); flex-wrap: wrap;
  }
  .ad-search-wrap { position: relative; }
  .ad-search-wrap span {
    position: absolute; left: 12px; top: 50%;
    transform: translateY(-50%); pointer-events: none; font-size: 14px;
  }
  .ad-search-input {
    padding: 9px 14px 9px 34px; border: 1px solid rgba(255,255,255,0.12); border-radius: 50px;
    background: rgba(255,255,255,0.06); color: #fff; font-size: 13px;
    font-family: 'DM Sans', sans-serif; outline: none; width: 220px; transition: border-color 0.2s;
  }
  .ad-search-input::placeholder { color: rgba(255,255,255,0.3); }
  .ad-search-input:focus { border-color: rgba(167,139,250,0.5); }
  .ad-filter-btn {
    padding: 8px 16px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.5);
    font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 12px;
    cursor: pointer; transition: all 0.2s;
  }
  .ad-filter-btn:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
  .ad-filter-btn.active {
    background: linear-gradient(135deg, #a78bfa, #4f46e5); border-color: transparent; color: #fff;
  }

  .ad-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .ad-table thead tr { background: rgba(255,255,255,0.04); border-bottom: 1px solid rgba(255,255,255,0.07); }
  .ad-table th {
    padding: 12px 18px; text-align: left; color: rgba(255,255,255,0.35);
    font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em;
  }
  .ad-table tbody tr { border-bottom: 1px solid rgba(255,255,255,0.04); transition: background 0.15s; }
  .ad-table tbody tr:last-child { border-bottom: none; }
  .ad-table tbody tr:hover { background: rgba(255,255,255,0.03); }
  .ad-table td { padding: 13px 18px; color: rgba(255,255,255,0.75); vertical-align: middle; }

  .ad-user-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1);
  }
  .ad-user-name { font-weight: 700; color: #fff; font-size: 13px; }

  .adpill { display: inline-block; padding: 3px 10px; border-radius: 50px; font-size: 11px; font-weight: 700; text-transform: capitalize; letter-spacing: 0.04em; }
  .adpill-farmer   { background: rgba(22,163,74,0.15);  color: #86efac; border: 1px solid rgba(22,163,74,0.25); }
  .adpill-buyer    { background: rgba(37,99,235,0.15);  color: #93c5fd; border: 1px solid rgba(37,99,235,0.25); }
  .adpill-delivered{ background: rgba(22,163,74,0.15);  color: #86efac; border: 1px solid rgba(22,163,74,0.25); }
  .adpill-pending  { background: rgba(217,119,6,0.15);  color: #fcd34d; border: 1px solid rgba(217,119,6,0.25); }
  .adpill-cancelled{ background: rgba(220,38,38,0.15);  color: #fca5a5; border: 1px solid rgba(220,38,38,0.25); }
  .adpill-other    { background: rgba(37,99,235,0.15);  color: #93c5fd; border: 1px solid rgba(37,99,235,0.25); }

  .ad-action-btn {
    padding: 5px 11px; border-radius: 7px; border: none;
    font-weight: 700; font-size: 11px; cursor: pointer; transition: opacity 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .ad-btn-edit   { background: rgba(37,99,235,0.15); color: #93c5fd; }
  .ad-btn-delete { background: rgba(220,38,38,0.15); color: #fca5a5; }
  .ad-btn-edit:hover, .ad-btn-delete:hover { opacity: 0.7; }
  .ad-btn-view {
    display: inline-block; padding: 5px 11px; border-radius: 7px;
    background: rgba(167,139,250,0.15); color: #c4b5fd;
    font-weight: 700; font-size: 11px; text-decoration: none; transition: opacity 0.2s;
  }
  .ad-btn-view:hover { opacity: 0.7; }

  .ad-empty { padding: 56px 20px; text-align: center; color: rgba(255,255,255,0.3); }
  .ad-empty-icon { font-size: 44px; margin-bottom: 10px; }
  .ad-empty p { font-size: 14px; }

  .ad-acc-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .ad-acc-card {
    border-radius: 20px; padding: 28px 22px; text-align: center;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  }
  .ad-acc-icon { font-size: 38px; margin-bottom: 10px; }
  .ad-acc-role { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 800; margin-bottom: 18px; }
  .ad-acc-field {
    background: rgba(255,255,255,0.06); border-radius: 10px; padding: 10px 14px;
    margin-bottom: 8px; text-align: left; border: 1px solid rgba(255,255,255,0.07);
  }
  .ad-acc-field-lbl {
    font-size: 10px; color: rgba(255,255,255,0.35); font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 3px;
  }
  .ad-acc-field-val { font-size: 13px; color: rgba(255,255,255,0.8); font-weight: 600; word-break: break-all; }

  .ad-warn {
    background: rgba(234,179,8,0.1); border: 1px solid rgba(234,179,8,0.25);
    border-radius: 14px; padding: 14px 20px; margin-bottom: 18px;
    color: #fde68a; font-size: 13px; font-weight: 600;
  }

  .ad-modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7);
    backdrop-filter: blur(8px); display: flex; align-items: center;
    justify-content: center; z-index: 9999; padding: 20px;
  }
  .ad-modal {
    background: #161a2e; border: 1px solid rgba(255,255,255,0.1);
    border-radius: 24px; padding: 36px; width: 100%; max-width: 460px;
    box-shadow: 0 30px 60px rgba(0,0,0,0.5);
  }
  .ad-modal h2 { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 24px; }
  .ad-modal-field { margin-bottom: 14px; }
  .ad-modal-label {
    display: block; font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.4);
    text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px;
  }
  .ad-modal-input, .ad-modal-select {
    width: 100%; padding: 10px 14px; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px;
    background: rgba(255,255,255,0.06); color: #fff; font-size: 13px;
    font-family: 'DM Sans', sans-serif; outline: none; transition: border-color 0.2s;
  }
  .ad-modal-input:focus, .ad-modal-select:focus { border-color: rgba(167,139,250,0.5); }
  .ad-modal-input::placeholder { color: rgba(255,255,255,0.25); }
  .ad-modal-select option { background: #161a2e; }
  .ad-modal-actions { display: flex; gap: 10px; margin-top: 8px; }
  .ad-modal-cancel {
    flex: 1; padding: 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
    background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.6);
    font-weight: 700; font-size: 14px; cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: background 0.2s;
  }
  .ad-modal-cancel:hover { background: rgba(255,255,255,0.1); }
  .ad-modal-save {
    flex: 1; padding: 12px; border-radius: 10px; border: none;
    background: linear-gradient(135deg, #a78bfa, #4f46e5); color: #fff;
    font-weight: 700; font-size: 14px; cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: opacity 0.2s; box-shadow: 0 4px 14px rgba(99,102,241,0.35);
  }
  .ad-modal-save:disabled { opacity: 0.5; cursor: not-allowed; }

  .ad-loading {
    display: flex; justify-content: center; align-items: center;
    height: 100vh; background: #08090f;
    font-family: 'DM Sans', sans-serif; color: rgba(255,255,255,0.4); position: relative;
  }
  .ad-spinner {
    width: 52px; height: 52px; border: 3px solid rgba(167,139,250,0.15);
    border-top-color: #a78bfa; border-radius: 50%;
    animation: spin 0.85s linear infinite; margin: 0 auto 14px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  @media (max-width: 1024px) { .ad-stats { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 900px) {
    .ad-overview { grid-template-columns: 1fr; }
    .ad-acc-grid { grid-template-columns: 1fr; }
    .ad-header { padding: 0 20px; }
    .ad-main { padding: 24px 16px 48px; }
  }
  @media (max-width: 600px) {
    .ad-stats { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .ad-hero-title { font-size: 22px; }
    .ad-table { font-size: 12px; }
    .ad-table th, .ad-table td { padding: 10px 12px; }
    .ad-brand-name { font-size: 18px; }
  }
  @media (max-width: 420px) { .ad-header-actions .ad-hbtn:first-child { display: none; } }
`;

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats]         = useState({ products: 0, orders: 0, delivered: 0, pending: 0 });
  const [orders, setOrders]       = useState([]);
  const [users, setUsers]         = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading]     = useState(true);
  const [userFilter, setUserFilter] = useState('all');
  const [userSearch, setUserSearch] = useState('');
  const [editUser, setEditUser]   = useState(null);
  const [editForm, setEditForm]   = useState({});
  const [saving, setSaving]       = useState(false);

  useEffect(() => {
    Promise.all([api.get('/orders'), api.get('/products'), api.get('/users')])
      .then(([oRes, pRes, uRes]) => {
        const allOrders   = oRes.data.data || [];
        const allProducts = pRes.data.data || [];
        const allUsers    = uRes.data || [];
        setOrders(allOrders);
        setUsers(allUsers);
        setStats({
          products:  allProducts.length,
          orders:    allOrders.length,
          delivered: allOrders.filter(o => o.status === 'delivered').length,
          pending:   allOrders.filter(o => o.status === 'pending').length,
        });
      }).finally(() => setLoading(false));
  }, []);

  const handleDeleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };

  const handleEditUser = (u) => {
    setEditUser(u);
    setEditForm({ name: u.name, email: u.email, role: u.role, phone: u.phone || '', address: u.address || '' });
  };

  const handleSaveUser = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/users/${editUser.id}`, editForm);
      setUsers(users.map(u => u.id === editUser.id ? res.data : u));
      setEditUser(null);
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to update user.');
    } finally { setSaving(false); }
  };

  const filteredUsers = users.filter(u => {
    const matchRole   = userFilter === 'all' || u.role === userFilter;
    const matchSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                        u.email.toLowerCase().includes(userSearch.toLowerCase());
    return matchRole && matchSearch;
  });

  if (loading) return (
    <>
      <style>{css}</style>
      <div className="ad-loading">
        <div className="ad-bg" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="ad-spinner" />
          <p style={{ fontSize: '15px' }}>Loading admin dashboard…</p>
        </div>
      </div>
    </>
  );

  const statCards = [
    { label: 'Products',       value: stats.products, icon: '🥦', color: '#4ade80' },
    { label: 'Total Orders',   value: stats.orders,   icon: '📦', color: '#60a5fa' },
    { label: 'Total Users',    value: users.length,   icon: '👥', color: '#a78bfa' },
    { label: 'Pending Orders', value: stats.pending,  icon: '⏳', color: '#fbbf24' },
  ];

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'users',    label: '👥 Users' },
    { key: 'orders',   label: '📦 Orders' },
    { key: 'accounts', label: '🔑 Accounts' },
  ];

  const defaultAccounts = [
    { role: 'Admin',  email: 'admin@agridirect.com',  password: 'password', icon: '👑', color: '#a78bfa' },
    { role: 'Farmer', email: 'farmer@agridirect.com', password: 'password', icon: '🌾', color: '#4ade80' },
    { role: 'Buyer',  email: 'buyer@agridirect.com',  password: 'password', icon: '🛒', color: '#60a5fa' },
  ];

  const orderPillClass = (s) =>
    s === 'delivered' ? 'adpill adpill-delivered' :
    s === 'pending'   ? 'adpill adpill-pending' :
    s === 'cancelled' ? 'adpill adpill-cancelled' : 'adpill adpill-other';

  return (
    <>
      <style>{css}</style>
      <div className="ad">
        <div className="ad-bg" />
        <div className="ad-content">

          <header className="ad-header">
            <div className="ad-header-inner">
              <div className="ad-brand">
                <div className="ad-brand-icon">👑</div>
                <div>
                  <div className="ad-brand-name">AgriDirect</div>
                  <div className="ad-brand-role">Admin Console</div>
                </div>
              </div>
              <div className="ad-header-actions">
                <Link to="/products" className="ad-hbtn ad-hbtn-ghost">🥦 Products</Link>
                <Link to="/orders"   className="ad-hbtn ad-hbtn-primary">📦 Orders</Link>
              </div>
            </div>
          </header>

          <main className="ad-main">

            <div className="ad-hero">
              <div>
                <div className="ad-hero-title">
                  Welcome back, <em>{user.name?.split(' ')[0]}</em> 👋
                </div>
                <div className="ad-hero-sub">Manage the AgriDirect platform from here.</div>
              </div>
              <div className="ad-hero-badge">
                <span className="admin-dot" />
                {stats.pending} pending order{stats.pending !== 1 ? 's' : ''}
              </div>
            </div>

            <div className="ad-stats">
              {statCards.map(s => (
                <div key={s.label} className="ad-stat">
                  <span className="ad-stat-emoji">{s.icon}</span>
                  <div className="ad-stat-val" style={{ color: s.color }}>{s.value}</div>
                  <div className="ad-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="ad-tabs">
              {tabs.map(t => (
                <button key={t.key}
                  className={`ad-tab${activeTab === t.key ? ' active' : ''}`}
                  onClick={() => setActiveTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>

            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="ad-overview">
                {[
                  { label: 'Manage Products',  desc: 'View and manage all farm products.',  icon: '🥦', to: '/products' },
                  { label: 'Manage Orders',    desc: 'View all orders placed by buyers.',   icon: '📦', to: '/orders' },
                  { label: 'Manage Users',     desc: 'View and manage farmers and buyers.', icon: '👥', tab: 'users' },
                  { label: 'Default Accounts', desc: 'View seeded test accounts.',          icon: '🔑', tab: 'accounts' },
                ].map(item => (
                  item.to ? (
                    <Link key={item.label} to={item.to} className="ad-ov-card">
                      <span className="ad-ov-icon">{item.icon}</span>
                      <div>
                        <div className="ad-ov-title">{item.label}</div>
                        <div className="ad-ov-desc">{item.desc}</div>
                        <span className="ad-ov-arrow">Open →</span>
                      </div>
                    </Link>
                  ) : (
                    <div key={item.label} className="ad-ov-card" onClick={() => setActiveTab(item.tab)}>
                      <span className="ad-ov-icon">{item.icon}</span>
                      <div>
                        <div className="ad-ov-title">{item.label}</div>
                        <div className="ad-ov-desc">{item.desc}</div>
                        <span className="ad-ov-arrow">Open →</span>
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}

            {/* USERS */}
            {activeTab === 'users' && (
              <div className="ad-panel">
                <div className="ad-filter-row">
                  <div className="ad-search-wrap">
                    <span>🔍</span>
                    <input type="text" placeholder="Search users…"
                      value={userSearch} onChange={e => setUserSearch(e.target.value)}
                      className="ad-search-input" />
                  </div>
                  {[
                    { val: 'all',    label: `All (${users.filter(u => u.role !== 'admin').length})` },
                    { val: 'farmer', label: `🌾 Farmers (${users.filter(u => u.role === 'farmer').length})` },
                    { val: 'buyer',  label: `🛒 Buyers (${users.filter(u => u.role === 'buyer').length})` },
                  ].map(f => (
                    <button key={f.val}
                      className={`ad-filter-btn${userFilter === f.val ? ' active' : ''}`}
                      onClick={() => setUserFilter(f.val)}>
                      {f.label}
                    </button>
                  ))}
                </div>
                {filteredUsers.filter(u => u.role !== 'admin').length === 0 ? (
                  <div className="ad-empty"><div className="ad-empty-icon">👥</div><p>No users found.</p></div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table className="ad-table">
                      <thead>
                        <tr>{['User','Email','Role','Phone','Address','Joined','Actions'].map(h => <th key={h}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {filteredUsers.filter(u => u.role !== 'admin').map(u => (
                          <tr key={u.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div className="ad-user-avatar"
                                  style={{ background: u.role === 'farmer' ? 'rgba(22,163,74,0.15)' : 'rgba(37,99,235,0.15)' }}>
                                  {u.role === 'farmer' ? '🌾' : '🛒'}
                                </div>
                                <div className="ad-user-name">{u.name}</div>
                              </div>
                            </td>
                            <td style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{u.email}</td>
                            <td><span className={u.role === 'farmer' ? 'adpill adpill-farmer' : 'adpill adpill-buyer'}>{u.role}</span></td>
                            <td style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{u.phone || '—'}</td>
                            <td style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.address || '—'}</td>
                            <td style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
                              {new Date(u.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '6px' }}>
                                <button className="ad-action-btn ad-btn-edit" onClick={() => handleEditUser(u)}>✏️ Edit</button>
                                <button className="ad-action-btn ad-btn-delete" onClick={() => handleDeleteUser(u.id)}>🗑️</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ORDERS */}
            {activeTab === 'orders' && (
              <div className="ad-panel">
                {orders.length === 0 ? (
                  <div className="ad-empty"><div className="ad-empty-icon">📭</div><p>No orders yet.</p></div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table className="ad-table">
                      <thead>
                        <tr>{['Order #','Buyer','Amount','Payment','Status','Date','Action'].map(h => <th key={h}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {orders.map(o => (
                          <tr key={o.id}>
                            <td style={{ fontFamily: 'monospace', fontWeight: 700, color: '#fff' }}>#{o.id}</td>
                            <td>{o.buyer?.name || 'N/A'}</td>
                            <td style={{ color: '#4ade80', fontWeight: 700 }}>₱{o.total_amount}</td>
                            <td style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)' }}>{o.payment_method}</td>
                            <td><span className={orderPillClass(o.status)}>{o.status}</span></td>
                            <td style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
                              {new Date(o.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </td>
                            <td><Link to={`/orders/${o.id}`} className="ad-btn-view">View →</Link></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ACCOUNTS */}
            {activeTab === 'accounts' && (
              <div>
                <div className="ad-warn">⚠️ These are seeded test accounts. Change passwords before going to production!</div>
                <div className="ad-acc-grid">
                  {defaultAccounts.map(acc => (
                    <div key={acc.role} className="ad-acc-card">
                      <div className="ad-acc-icon">{acc.icon}</div>
                      <div className="ad-acc-role" style={{ color: acc.color }}>{acc.role}</div>
                      <div className="ad-acc-field">
                        <div className="ad-acc-field-lbl">Email</div>
                        <div className="ad-acc-field-val">{acc.email}</div>
                      </div>
                      <div className="ad-acc-field">
                        <div className="ad-acc-field-lbl">Password</div>
                        <div className="ad-acc-field-val">{acc.password}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </main>
        </div>

        {/* MODAL */}
        {editUser && (
          <div className="ad-modal-overlay">
            <div className="ad-modal">
              <h2>✏️ Edit User</h2>
              {[
                { label: 'Full Name', key: 'name',    type: 'text' },
                { label: 'Email',     key: 'email',   type: 'email' },
                { label: 'Phone',     key: 'phone',   type: 'text' },
                { label: 'Address',   key: 'address', type: 'text' },
              ].map(f => (
                <div key={f.key} className="ad-modal-field">
                  <label className="ad-modal-label">{f.label}</label>
                  <input type={f.type} value={editForm[f.key] || ''}
                    onChange={e => setEditForm({ ...editForm, [f.key]: e.target.value })}
                    className="ad-modal-input" placeholder={`Enter ${f.label.toLowerCase()}`} />
                </div>
              ))}
              <div className="ad-modal-field">
                <label className="ad-modal-label">Role</label>
                <select value={editForm.role}
                  onChange={e => setEditForm({ ...editForm, role: e.target.value })}
                  className="ad-modal-select">
                  <option value="buyer">🛒 Buyer</option>
                  <option value="farmer">🌾 Farmer</option>
                </select>
              </div>
              <div className="ad-modal-actions">
                <button className="ad-modal-cancel" onClick={() => setEditUser(null)}>Cancel</button>
                <button className="ad-modal-save" onClick={handleSaveUser} disabled={saving}>
                  {saving ? 'Saving…' : '💾 Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}