import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(form);
      if (user.role === 'farmer') navigate('/dashboard/farmer');
      else if (user.role === 'admin') navigate('/dashboard/admin');
      else navigate('/dashboard/buyer');
    } catch (_) {}
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: 'url(/farm-bg.webp)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Segoe UI, sans-serif',
      position: 'relative',
    }}>
      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(2px)',
      }} />

      {/* Card */}
      <div style={{
        background: 'rgba(255,255,255,0.97)',
        borderRadius: '24px',
        padding: '48px',
        width: '100%',
        maxWidth: '440px',
        boxShadow: '0 32px 64px rgba(0,0,0,0.35)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '56px', marginBottom: '8px' }}>🌾</div>
          <h1 style={{ fontSize: '30px', fontWeight: '800', color: '#14532d', margin: 0 }}>AgriDirect</h1>
          <p style={{ color: '#6b7280', marginTop: '6px', fontSize: '14px' }}>Farm Fresh, Direct to You</p>
        </div>

        <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>Welcome back!</h2>
        <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>Login to your account to continue</p>

        {error && (
          <div style={{
            background: error.includes('pending') ? '#fffbeb' : '#fef2f2',
            border: `1px solid ${error.includes('pending') ? '#fcd34d' : '#fca5a5'}`,
            color: error.includes('pending') ? '#92400e' : '#dc2626',
            padding: '14px 16px', borderRadius: '10px',
            marginBottom: '20px', fontSize: '14px', fontWeight: '600', lineHeight: 1.5
          }}>
            {error.includes('pending') ? '⏳ ' : '⚠️ '}{error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#374151', marginBottom: '6px', fontSize: '14px' }}>
              Email Address
            </label>
            <input type="email" name="email" value={form.email}
              onChange={handleChange} required placeholder="you@example.com"
              style={{
                width: '100%', padding: '12px 16px',
                border: '2px solid #e5e7eb', borderRadius: '10px',
                fontSize: '15px', outline: 'none', boxSizing: 'border-box',
              }}
              onFocus={e => e.target.style.borderColor = '#16a34a'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#374151', marginBottom: '6px', fontSize: '14px' }}>
              Password
            </label>
            <input type="password" name="password" value={form.password}
              onChange={handleChange} required placeholder="••••••••"
              style={{
                width: '100%', padding: '12px 16px',
                border: '2px solid #e5e7eb', borderRadius: '10px',
                fontSize: '15px', outline: 'none', boxSizing: 'border-box',
              }}
              onFocus={e => e.target.style.borderColor = '#16a34a'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: loading ? '#86efac' : 'linear-gradient(135deg, #16a34a, #14532d)',
            color: 'white', border: 'none', borderRadius: '10px',
            fontSize: '16px', fontWeight: '700',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 15px rgba(22,163,74,0.4)'
          }}>
            {loading ? 'Logging in...' : 'Login →'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
          <span style={{ padding: '0 12px', color: '#9ca3af', fontSize: '13px' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
        </div>

        <Link to="/register" style={{
          display: 'block', width: '100%', padding: '14px',
          background: 'white', color: '#16a34a',
          border: '2px solid #16a34a', borderRadius: '10px',
          fontSize: '16px', fontWeight: '700', cursor: 'pointer',
          textAlign: 'center', textDecoration: 'none', boxSizing: 'border-box',
        }}>
          Create New Account
        </Link>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#9ca3af', fontSize: '12px' }}>
          © 2026 AgriDirect. Connecting Filipino Farmers to Buyers. 🌾
        </p>
      </div>
    </div>
  );
}