import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function Profile() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name:    user?.name    || '',
    phone:   user?.phone   || '',
    address: user?.address || '',
  });
  const [photo, setPhoto]     = useState(null);
  const [preview, setPreview] = useState(
    user?.profile_photo ? `http://127.0.0.1:8000/storage/${user.profile_photo}` : null
  );
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState('');

  const dashPath =
    user?.role === 'farmer' ? '/dashboard/farmer' :
    user?.role === 'admin'  ? '/dashboard/admin'  : '/dashboard/buyer';

  const rc = {
    farmer: { grad: 'linear-gradient(135deg, #14532d, #16a34a)', color: '#16a34a', bg: '#f0fdf4', light: '#dcfce7' },
    buyer:  { grad: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#2563eb', bg: '#eff6ff', light: '#dbeafe' },
    admin:  { grad: 'linear-gradient(135deg, #1e1b4b, #4f46e5)', color: '#4f46e5', bg: '#f5f3ff', light: '#ede9fe' },
  }[user?.role] || { grad: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#2563eb', bg: '#eff6ff', light: '#dbeafe' };

  const roleIcons = { farmer: '🌾', buyer: '🛒', admin: '👑' };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) { setPhoto(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setError(''); setSuccess(false);
    try {
      const formData = new FormData();
      formData.append('name',    form.name);
      formData.append('phone',   form.phone);
      formData.append('address', form.address);
      if (photo) formData.append('profile_photo', photo);

      const res = await api.post('/profile/update', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUser(res.data);
      localStorage.setItem('agridirect_user', JSON.stringify(res.data));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally { setSaving(false); }
  };

  const inputStyle = {
    width: '100%', padding: '11px 14px',
    border: '2px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'Segoe UI, sans-serif',
    background: 'white',
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: rc.grad, padding: '24px 40px', color: 'white' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate(dashPath)} style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
            padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '14px'
          }}>← Back</button>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '800', margin: 0 }}>👤 My Profile</h1>
            <p style={{ margin: '3px 0 0', opacity: 0.8, fontSize: '13px' }}>Manage your personal information</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 20px' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ background: 'white', borderRadius: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', overflow: 'hidden' }}>

            {/* TOP BANNER with avatar */}
            <div style={{ background: rc.grad, padding: '32px', display: 'flex', alignItems: 'flex-end', gap: '24px', position: 'relative' }}>
              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                {preview ? (
                  <img src={preview} alt="Profile"
                    style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '4px solid white', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}
                  />
                ) : (
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '44px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
                    {roleIcons[user?.role]}
                  </div>
                )}
                {/* Camera button */}
                <button type="button" onClick={() => document.getElementById('photoInput').click()}
                  style={{
                    position: 'absolute', bottom: '2px', right: '2px',
                    width: '30px', height: '30px', borderRadius: '50%',
                    background: 'white', border: `2px solid ${rc.color}`,
                    color: rc.color, fontSize: '14px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                  }}>📷</button>
              </div>
              <input id="photoInput" type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />

              {/* Name + role + email */}
              <div style={{ color: 'white', paddingBottom: '4px' }}>
                <div style={{ fontSize: '22px', fontWeight: '900', lineHeight: 1.2 }}>{user?.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <span style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', textTransform: 'capitalize' }}>
                    {roleIcons[user?.role]} {user?.role}
                  </span>
                  <span style={{ opacity: 0.75, fontSize: '13px' }}>{user?.email}</span>
                </div>
                {user?.phone && (
                  <div style={{ opacity: 0.7, fontSize: '13px', marginTop: '4px' }}>📱 {user.phone}</div>
                )}
                {user?.address && (
                  <div style={{ opacity: 0.7, fontSize: '13px', marginTop: '2px' }}>📍 {user.address}</div>
                )}
              </div>
            </div>

            {/* FORM BODY */}
            <div style={{ padding: '32px' }}>
              <h2 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: '800', color: '#111827' }}>
                ✏️ Edit Information
              </h2>

              {error && (
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>
                  ⚠️ {error}
                </div>
              )}
              {success && (
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', color: '#16a34a', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>
                  ✅ Profile updated successfully!
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

                {/* Full Name */}
                <div>
                  <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Full Name *</label>
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                    placeholder="Juan dela Cruz" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = rc.color}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>

                {/* Email — read only */}
                <div>
                  <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Email Address</label>
                  <input type="email" value={user?.email || ''} disabled
                    style={{ ...inputStyle, background: '#f8fafc', color: '#9ca3af', cursor: 'not-allowed' }}
                  />
                  <p style={{ fontSize: '11px', color: '#9ca3af', margin: '4px 0 0' }}>Email cannot be changed.</p>
                </div>

                {/* Phone */}
                <div>
                  <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Phone Number</label>
                  <input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="09XXXXXXXXX" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = rc.color}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>

                {/* Address */}
                <div>
                  <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Address</label>
                  <input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                    placeholder="Barangay, City, Province" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = rc.color}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
              </div>

              {/* Photo upload button */}
              <div style={{ marginTop: '16px', padding: '14px 16px', background: rc.bg, borderRadius: '12px', border: `1px dashed ${rc.color}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: '700', color: rc.color, fontSize: '14px' }}>📷 Profile Photo</div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                    {photo ? `Selected: ${photo.name}` : 'JPG or PNG, max 2MB'}
                  </div>
                </div>
                <button type="button" onClick={() => document.getElementById('photoInput').click()}
                  style={{ padding: '8px 16px', background: rc.color, color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
                  {preview ? 'Change' : 'Upload'}
                </button>
              </div>

              {/* Save Button */}
              <button type="submit" disabled={saving} style={{
                width: '100%', padding: '14px', marginTop: '20px',
                background: saving ? '#d1d5db' : rc.grad,
                color: 'white', border: 'none', borderRadius: '12px',
                fontSize: '15px', fontWeight: '800',
                cursor: saving ? 'not-allowed' : 'pointer',
                boxShadow: saving ? 'none' : `0 4px 16px ${rc.color}44`
              }}>
                {saving ? '⏳ Saving...' : '💾 Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}