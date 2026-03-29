import { useState, useEffect } from 'react';
import { useNavigate }         from 'react-router-dom';
import api                     from '../../services/api';

export default function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all');
  const [search, setSearch]     = useState('');
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    api.get('/users')
      .then(res => setUsers(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this user? This cannot be undone.')) return;
    await api.delete(`/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };

  const handleEdit = (u) => {
    setEditUser(u);
    setEditForm({ name: u.name, email: u.email, role: u.role, phone: u.phone || '', address: u.address || '' });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/users/${editUser.id}`, editForm);
      setUsers(users.map(u => u.id === editUser.id ? res.data : u));
      setEditUser(null);
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to update user.');
    } finally { setSaving(false); }
  };

  const filtered = users.filter(u => {
    if (u.role === 'admin') return false;
    const matchRole   = filter === 'all' || u.role === filter;
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const farmers = users.filter(u => u.role === 'farmer').length;
  const buyers  = users.filter(u => u.role === 'buyer').length;

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e1b4b, #4f46e5)', padding: '28px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => navigate('/dashboard/admin')} style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
              padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
            }}>← Back</button>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>👥 User Management</h1>
              <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>Manage all farmers and buyers on AgriDirect</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              { value: farmers,         label: '🌾 Farmers' },
              { value: buyers,          label: '🛒 Buyers' },
              { value: farmers + buyers, label: '👥 Total' },
            ].map(s => (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '12px', padding: '12px 20px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
                <div style={{ fontSize: '22px', fontWeight: '800' }}>{s.value}</div>
                <div style={{ fontSize: '12px', opacity: 0.85 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 20px' }}>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
            <input type="text" placeholder="Search by name or email..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ padding: '10px 16px 10px 38px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', width: '260px' }}
              onFocus={e => e.target.style.borderColor = '#4f46e5'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>
          {[
            { key: 'all',    label: `All Users (${farmers + buyers})` },
            { key: 'farmer', label: `🌾 Farmers (${farmers})` },
            { key: 'buyer',  label: `🛒 Buyers (${buyers})` },
          ].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{
                padding: '9px 18px', borderRadius: '20px', border: 'none',
                background: filter === f.key ? '#4f46e5' : 'white',
                color: filter === f.key ? 'white' : '#6b7280',
                fontWeight: '700', fontSize: '13px', cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)'
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>👥</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>Loading users...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', color: '#9ca3af', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔍</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>No users found.</p>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                  {['User', 'Email', 'Role', 'Phone', 'Address', 'Joined', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#6b7280', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '38px', height: '38px', borderRadius: '50%', flexShrink: 0,
                          background: u.role === 'farmer' ? '#f0fdf4' : '#eff6ff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
                        }}>
                          {u.role === 'farmer' ? '🌾' : '🛒'}
                        </div>
                        <span style={{ fontWeight: '700', color: '#111827' }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#6b7280' }}>{u.email}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                        background: u.role === 'farmer' ? '#f0fdf4' : '#eff6ff',
                        color: u.role === 'farmer' ? '#16a34a' : '#2563eb',
                        textTransform: 'capitalize'
                      }}>
                        {u.role === 'farmer' ? '🌾' : '🛒'} {u.role}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '13px' }}>{u.phone || '—'}</td>
                    <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '13px', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {u.address || '—'}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#9ca3af', fontSize: '12px' }}>
                      {new Date(u.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button onClick={() => handleEdit(u)} style={{
                          padding: '6px 12px', borderRadius: '8px', border: 'none',
                          background: '#eff6ff', color: '#2563eb',
                          fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                        }}>✏️ Edit</button>
                        <button onClick={() => handleDelete(u.id)} style={{
                          padding: '6px 12px', borderRadius: '8px', border: 'none',
                          background: '#fef2f2', color: '#ef4444',
                          fontWeight: '700', fontSize: '12px', cursor: 'pointer'
                        }}>🗑️ Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '36px', width: '100%', maxWidth: '480px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
            <h2 style={{ margin: '0 0 24px', fontSize: '20px', fontWeight: '800', color: '#111827' }}>✏️ Edit User</h2>
            {[
              { label: 'Full Name', key: 'name',    type: 'text' },
              { label: 'Email',     key: 'email',   type: 'email' },
              { label: 'Phone',     key: 'phone',   type: 'text' },
              { label: 'Address',   key: 'address', type: 'text' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>{f.label}</label>
                <input type={f.type} value={editForm[f.key] || ''}
                  onChange={e => setEditForm({ ...editForm, [f.key]: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#4f46e5'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            ))}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Role</label>
              <select value={editForm.role} onChange={e => setEditForm({ ...editForm, role: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none' }}>
                <option value="buyer">🛒 Buyer</option>
                <option value="farmer">🌾 Farmer</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setEditUser(null)} style={{
                flex: 1, padding: '12px', borderRadius: '10px',
                border: '2px solid #e5e7eb', background: 'white',
                color: '#6b7280', fontWeight: '700', fontSize: '14px', cursor: 'pointer'
              }}>Cancel</button>
              <button onClick={handleSave} disabled={saving} style={{
                flex: 1, padding: '12px', borderRadius: '10px', border: 'none',
                background: saving ? '#a5b4fc' : 'linear-gradient(135deg, #4f46e5, #1e1b4b)',
                color: 'white', fontWeight: '700', fontSize: '14px',
                cursor: saving ? 'not-allowed' : 'pointer'
              }}>
                {saving ? 'Saving...' : '💾 Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}