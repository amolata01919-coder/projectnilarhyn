import { useState, useEffect } from 'react';
import { Link, useNavigate }   from 'react-router-dom';
import { productService }      from '../../services/productService';
import { useCart }             from '../../context/CartContext';

export default function BuyerProducts() {
  const navigate    = useNavigate();
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [added, setAdded]       = useState(null);

  useEffect(() => { fetchProducts(); }, [search]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll({ search });
      setProducts(res.data.data || []);
    } catch (_) {} finally { setLoading(false); }
  };

  const handleAddToCart = (product) => {
    addItem(product, 1);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', padding: '28px 40px', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => navigate('/dashboard/buyer')} style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
              padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
            }}>← Back</button>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>🛒 Browse Products</h1>
              <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '14px' }}>Fresh from Filipino farmers</p>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
            <input type="text" placeholder="Search products..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ padding: '10px 16px 10px 42px', borderRadius: '10px', border: 'none', fontSize: '14px', outline: 'none', width: '280px' }}
            />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 20px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>🌾</div>
            <p>Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
            <div style={{ fontSize: '40px' }}>🔍</div>
            <p style={{ fontSize: '16px', fontWeight: '600' }}>No products found.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {products.map(p => (
              <div key={p.id} style={{
                background: 'white', borderRadius: '16px', overflow: 'hidden',
                boxShadow: '0 2px 12px rgba(0,0,0,0.07)', border: '1px solid #f3f4f6',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)'; }}
              >
                {p.image ? (
                  <img
                    src={`http://127.0.0.1:8000/storage/${p.image}`}
                    alt={p.name}
                    style={{ width: '100%', height: '170px', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '170px', background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px' }}>🥦</div>
                )}
                <div style={{ padding: '16px' }}>
                  <span style={{ background: '#eff6ff', color: '#2563eb', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px' }}>
                    {p.category?.name || 'Uncategorized'}
                  </span>
                  <h3 style={{ margin: '8px 0 4px', fontSize: '15px', fontWeight: '800', color: '#111827' }}>{p.name}</h3>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 10px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {p.description || 'No description.'}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: '#16a34a' }}>
                      ₱{p.price}<span style={{ fontSize: '12px', color: '#6b7280' }}>/{p.unit}</span>
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 8px', borderRadius: '8px', background: p.stock > 10 ? '#f0fdf4' : '#fffbeb', color: p.stock > 10 ? '#16a34a' : '#f59e0b' }}>
                      {p.stock} left
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Link to={`/products/${p.id}`} style={{
                      flex: 1, textAlign: 'center', padding: '9px', borderRadius: '8px',
                      border: '2px solid #2563eb', color: '#2563eb',
                      fontWeight: '700', fontSize: '13px', textDecoration: 'none'
                    }}>View</Link>
                    <button onClick={() => handleAddToCart(p)} disabled={p.stock === 0}
                      style={{
                        flex: 1, padding: '9px', borderRadius: '8px', border: 'none',
                        background: added === p.id ? '#16a34a' : p.stock === 0 ? '#e5e7eb' : 'linear-gradient(135deg, #2563eb, #1e3a5f)',
                        color: p.stock === 0 ? '#9ca3af' : 'white',
                        fontWeight: '700', fontSize: '13px', cursor: p.stock === 0 ? 'not-allowed' : 'pointer'
                      }}>
                      {added === p.id ? '✓ Added!' : p.stock === 0 ? 'Out of Stock' : '🛒 Add'}
                    </button>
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