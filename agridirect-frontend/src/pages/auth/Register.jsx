import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '',
    role: 'buyer', phone: '', address: '',
  });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/login');
    } catch (_) {}
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    border: '2px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box',
  };

  const labelStyle = {
    display: 'block', fontWeight: '600',
    color: '#374151', marginBottom: '6px', fontSize: '13px'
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
        maxWidth: '520px',
        boxShadow: '0 32px 64px rgba(0,0,0,0.35)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '40px', marginBottom: '6px' }}>🌾</div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#14532d', margin: 0 }}>Join AgriDirect</h1>
          <p style={{ color: '#6b7280', marginTop: '4px', fontSize: '14px' }}>Create your account to get started</p>
        </div>

        {error && (
          <div style={{
            background: '#fef2f2', border: '1px solid #fca5a5',
            color: '#dc2626', padding: '12px 16px',
            borderRadius: '10px', marginBottom: '20px', fontSize: '14px'
          }}>{error}</div>
        )}

        {/* Role Toggle */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ ...labelStyle, marginBottom: '10px' }}>I am a...</label>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['buyer', 'farmer'].map((r) => (
              <button key={r} type="button"
                onClick={() => setForm({ ...form, role: r })}
                style={{
                  flex: 1, padding: '12px',
                  border: `2px solid ${form.role === r ? '#16a34a' : '#e5e7eb'}`,
                  borderRadius: '10px',
                  background: form.role === r ? '#16a34a' : 'white',
                  color: form.role === r ? 'white' : '#6b7280',
                  fontWeight: '700', fontSize: '15px', cursor: 'pointer',
                  transition: 'all 0.2s'
                }}>
                {r === 'buyer' ? '🛒 Buyer' : '🌾 Farmer'}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Full Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required
                placeholder="Juan dela Cruz" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Email Address *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required
                placeholder="you@example.com" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
            <div>
              <label style={labelStyle}>Password *</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required
                placeholder="Min. 8 characters" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
            <div>
              <label style={labelStyle}>Confirm Password *</label>
              <input type="password" name="password_confirmation" value={form.password_confirmation}
                onChange={handleChange} required style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange}
                placeholder="09XXXXXXXXX" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
            <div>
              <label style={labelStyle}>Address</label>
              <input type="text" name="address" value={form.address} onChange={handleChange}
                placeholder="City, Province" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
            </div>
          </div>

          {/* Notice for approval */}
          <div style={{ margin: '16px 0', padding: '12px 14px', background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '10px', fontSize: '13px', color: '#92400e', fontWeight: '600' }}>
            ⏳ Note: Your account will need admin approval before you can login.
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px', marginTop: '4px',
            background: loading ? '#86efac' : 'linear-gradient(135deg, #16a34a, #14532d)',
            color: 'white', border: 'none', borderRadius: '10px',
            fontSize: '16px', fontWeight: '700',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 15px rgba(22,163,74,0.4)'
          }}>
            {loading ? 'Creating account...' : 'Create Account →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280', fontSize: '14px' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none' }}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}