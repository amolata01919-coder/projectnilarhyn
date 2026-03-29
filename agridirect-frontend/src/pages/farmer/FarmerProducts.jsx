import { useState, useEffect } from 'react';
import { Link, useNavigate }   from 'react-router-dom';
import { productService }      from '../../services/productService';

export default function FarmerProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    productService.getMyProducts()
      .then(res => setProducts(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    await productService.delete(id);
    setProducts(products.filter(p => p.id !== id));
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #14532d, #16a34a)', padding: '28px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => navigate('/dashboard/farmer')} style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
              padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
            }}>← Back</button>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>🥦 My Products</h1>
              <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>{products.length} product(s) listed</p>
            </div>
          </div>
          <Link to="/products/add" style={{
            background: 'white', color: '#16a34a', padding: '10px 20px',
            borderRadius: '10px', fontWeight: '700', textDecoration: 'none', fontSize: '14px'
          }}>+ Add Product</Link>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '28px 20px' }}>

        {/* Search */}
        <div style={{ position: 'relative', maxWidth: '400px', marginBottom: '20px' }}>
          <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
          <input type="text" placeholder="Search my products..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '12px 16px 12px 42px',
              border: '2px solid #e5e7eb', borderRadius: '10px',
              fontSize: '14px', outline: 'none', boxSizing: 'border-box'
            }}
            onFocus={e => e.target.style.borderColor = '#16a34a'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>🌾</div>
            <p>Loading products...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>🌱</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>No products yet.</p>
            <Link to="/products/add" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none' }}>
              Add your first product!
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {filtered.map(p => (
              <div key={p.id} style={{
                background: 'white', borderRadius: '16px', overflow: 'hidden',
                boxShadow: '0 2px 12px rgba(0,0,0,0.07)', border: '1px solid #f3f4f6',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)'; }}
              >
                {/* Image */}
                {p.image ? (
                  <img
                    src={`http://127.0.0.1:8000/storage/${p.image}`}
                    alt={p.name}
                    style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '180px', background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px' }}>🥦</div>
                )}

                <div style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '800', color: '#111827' }}>{p.name}</h3>
                    <span style={{
                      padding: '3px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '700',
                      background: p.is_available ? '#dcfce7' : '#f3f4f6',
                      color: p.is_available ? '#16a34a' : '#6b7280'
                    }}>
                      {p.is_available ? '● Live' : '● Off'}
                    </span>
                  </div>

                  <div style={{ fontSize: '18px', fontWeight: '800', color: '#16a34a', marginBottom: '4px' }}>
                    ₱{p.price}
                    <span style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600' }}>/{p.unit}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '14px' }}>
                    Stock: {p.stock} · {p.category?.name}
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Link to={`/products/${p.id}`} style={{
                      flex: 1, textAlign: 'center', padding: '9px', borderRadius: '8px',
                      border: '2px solid #16a34a', color: '#16a34a',
                      fontWeight: '700', fontSize: '13px', textDecoration: 'none'
                    }}>View</Link>
                    <button onClick={() => handleDelete(p.id)} style={{
                      flex: 1, padding: '9px', borderRadius: '8px', border: 'none',
                      background: '#fef2f2', color: '#ef4444',
                      fontWeight: '700', fontSize: '13px', cursor: 'pointer'
                    }}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}