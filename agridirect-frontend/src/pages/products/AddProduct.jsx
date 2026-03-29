import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', price: '', unit: 'kg',
    stock: '', category_id: '', harvest_date: '', location: '',
  });
  const [image, setImage]       = useState(null);
  const [preview, setPreview]   = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError('');
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) formData.append(k, v); });
      if (image) formData.append('image', image);
      await productService.create(formData);
      navigate('/dashboard/farmer');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add product.');
    } finally { setLoading(false); }
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    border: '2px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box',
    fontFamily: 'Segoe UI, sans-serif',
  };

  const labelStyle = {
    display: 'block', fontWeight: '600',
    color: '#374151', marginBottom: '6px', fontSize: '13px'
  };

  const categories = [
    { id: 1, name: '🥦 Vegetables' },
    { id: 2, name: '🍎 Fruits' },
    { id: 3, name: '🌾 Grains' },
    { id: 4, name: '🥕 Root Crops' },
    { id: 5, name: '🌿 Herbs' },
    { id: 6, name: '🐔 Poultry' },
    { id: 7, name: '🐄 Livestock' },
  ];

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #14532d, #16a34a)',
        padding: '28px 40px', color: 'white'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/dashboard/farmer')} style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
            padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '14px'
          }}>
            ← Back
          </button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>🌱 Add New Product</h1>
            <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>Fill in the details of your farm product</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 20px' }}>
        {error && (
          <div style={{
            background: '#fef2f2', border: '1px solid #fca5a5',
            color: '#dc2626', padding: '14px 18px',
            borderRadius: '12px', marginBottom: '24px', fontSize: '14px', fontWeight: '600'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Product Image Upload */}
              <div style={{
                background: 'white', borderRadius: '16px', padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                  📷 Product Photo
                </h2>

                {/* Image Preview */}
                <div
                  onClick={() => document.getElementById('imageInput').click()}
                  style={{
                    width: '100%', height: '220px', borderRadius: '12px',
                    border: '2px dashed #d1d5db', background: preview ? 'transparent' : '#f9fafb',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', overflow: 'hidden', marginBottom: '12px',
                    transition: 'border-color 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#16a34a'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#d1d5db'}
                >
                  {preview ? (
                    <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ textAlign: 'center', color: '#9ca3af' }}>
                      <div style={{ fontSize: '40px', marginBottom: '8px' }}>📸</div>
                      <div style={{ fontWeight: '600', fontSize: '14px' }}>Click to upload photo</div>
                      <div style={{ fontSize: '12px', marginTop: '4px' }}>JPG, PNG up to 2MB</div>
                    </div>
                  )}
                </div>

                <input
                  id="imageInput" type="file" accept="image/*"
                  onChange={handleImage} style={{ display: 'none' }}
                />

                <button type="button"
                  onClick={() => document.getElementById('imageInput').click()}
                  style={{
                    width: '100%', padding: '10px',
                    background: '#f0fdf4', color: '#16a34a',
                    border: '2px solid #16a34a', borderRadius: '10px',
                    fontWeight: '700', fontSize: '14px', cursor: 'pointer'
                  }}>
                  {preview ? '🔄 Change Photo' : '📷 Choose Photo'}
                </button>
              </div>

              {/* Category & Unit */}
              <div style={{
                background: 'white', borderRadius: '16px', padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                  📦 Category & Unit
                </h2>
                <div style={{ marginBottom: '16px' }}>
                  <label style={labelStyle}>Category *</label>
                  <select name="category_id" value={form.category_id} onChange={handleChange} required
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#16a34a'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}>
                    <option value="">Select category...</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Unit *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {['kg', 'piece', 'bundle', 'sack'].map(u => (
                      <button key={u} type="button"
                        onClick={() => setForm({ ...form, unit: u })}
                        style={{
                          padding: '10px', borderRadius: '10px', border: '2px solid',
                          borderColor: form.unit === u ? '#16a34a' : '#e5e7eb',
                          background: form.unit === u ? '#f0fdf4' : 'white',
                          color: form.unit === u ? '#16a34a' : '#6b7280',
                          fontWeight: '700', fontSize: '13px', cursor: 'pointer',
                          textTransform: 'uppercase'
                        }}>
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Basic Info */}
              <div style={{
                background: 'white', borderRadius: '16px', padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                  📝 Product Details
                </h2>

                <div style={{ marginBottom: '16px' }}>
                  <label style={labelStyle}>Product Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required
                    placeholder="e.g. Fresh Tomatoes"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#16a34a'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>

                <div>
                  <label style={labelStyle}>Description</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={4}
                    placeholder="Describe your product — freshness, variety, how it was grown..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = '#16a34a'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>
              </div>

              {/* Pricing & Stock */}
              <div style={{
                background: 'white', borderRadius: '16px', padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                  💰 Pricing & Stock
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={labelStyle}>Price (₱) per {form.unit} *</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{
                        position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                        color: '#16a34a', fontWeight: '800', fontSize: '16px'
                      }}>₱</span>
                      <input type="number" name="price" value={form.price} onChange={handleChange} required min="0" step="0.01"
                        placeholder="0.00"
                        style={{ ...inputStyle, paddingLeft: '32px' }}
                        onFocus={e => e.target.style.borderColor = '#16a34a'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Stock Quantity *</label>
                    <input type="number" name="stock" value={form.stock} onChange={handleChange} required min="0"
                      placeholder="0"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#16a34a'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                </div>

                {/* Price Preview */}
                {form.price && form.stock && (
                  <div style={{
                    background: '#f0fdf4', border: '1px solid #bbf7d0',
                    borderRadius: '10px', padding: '12px 16px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <span style={{ fontSize: '13px', color: '#15803d', fontWeight: '600' }}>Total Stock Value</span>
                    <span style={{ fontSize: '16px', color: '#15803d', fontWeight: '800' }}>
                      ₱{(parseFloat(form.price) * parseInt(form.stock)).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Additional Info */}
              <div style={{
                background: 'white', borderRadius: '16px', padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                  📍 Additional Info
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={labelStyle}>Harvest Date</label>
                    <input type="date" name="harvest_date" value={form.harvest_date} onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#16a34a'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                  <div>
                    <label style={labelStyle}>Farm Location</label>
                    <input type="text" name="location" value={form.location} onChange={handleChange}
                      placeholder="e.g. Imus, Cavite"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#16a34a'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div style={{ marginTop: '24px' }}>
            <button type="submit" disabled={loading}
              style={{
                width: '100%', padding: '16px',
                background: loading ? '#86efac' : 'linear-gradient(135deg, #16a34a, #14532d)',
                color: 'white', border: 'none', borderRadius: '14px',
                fontSize: '17px', fontWeight: '800', cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 6px 20px rgba(22,163,74,0.4)',
                letterSpacing: '0.3px'
              }}>
              {loading ? '⏳ Adding Product...' : '🌱 Add Product to Market'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}