import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const { addItem }             = useCart();
  const { user }                = useAuth();

  useEffect(() => { fetchProducts(); }, [search]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll({ search });
      setProducts(res.data.data || []);
    } catch (_) {} finally { setLoading(false); }
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #14532d, #16a34a)', padding: '40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '900', margin: '0 0 8px', color: 'white' }}>
            🌱 Fresh From the Farm
          </h1>
          <p style={{ opacity: 0.85, fontSize: '15px', margin: '0 0 24px', color: 'white' }}>
            Directly sourced from Filipino farmers — fresh, affordable, and delivered to you.
          </p>
          <div style={{ position: 'relative', maxWidth: '500px' }}>
            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>🔍</span>
            <input type="text" placeholder="Search products..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: '12px', border: 'none', fontSize: '15px', outline: 'none', boxSizing: 'border-box', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
            />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌾</div>
            <p style={{ fontSize: '18px', fontWeight: '600' }}>Loading fresh products...</p>
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p style={{ fontSize: '18px', fontWeight: '600' }}>No products found.</p>
          </div>
        ) : (
          <>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px', fontWeight: '600' }}>
              Showing {products.length} product{products.length !== 1 ? 's' : ''}{search && ` for "${search}"`}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
              {products.map((product) => (
                <div key={product.id} style={{
                  background: 'white', borderRadius: '20px', overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.07)', border: '1px solid #f3f4f6',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.13)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.07)'; }}
                >
                  {product.image ? (
                    <img
                      src={`http://127.0.0.1:8000/storage/${product.image}`}
                      alt={product.name}
                      style={{ width: '100%', height: '190px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '190px', background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px' }}>🥦</div>
                  )}
                  <div style={{ padding: '18px' }}>
                    <span style={{ background: '#f0fdf4', color: '#16a34a', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', textTransform: 'uppercase' }}>
                      {product.category?.name || 'Uncategorized'}
                    </span>
                    <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#111827', margin: '8px 0 4px' }}>{product.name}</h3>
                    <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 12px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.description || 'No description available.'}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '18px', fontWeight: '800', color: '#16a34a' }}>
                        ₱{product.price}
                        <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280' }}>/{product.unit}</span>
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: product.stock > 10 ? '#16a34a' : '#f59e0b', background: product.stock > 10 ? '#f0fdf4' : '#fffbeb', padding: '3px 8px', borderRadius: '8px' }}>
                        {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#9ca3af', margin: '0 0 14px' }}>
                      📍 {product.farmer?.address || 'Location not specified'}
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/products/${product.id}`} style={{
                        flex: 1, textAlign: 'center', padding: '10px', borderRadius: '10px',
                        border: '2px solid #16a34a', color: '#16a34a',
                        fontWeight: '700', fontSize: '13px', textDecoration: 'none'
                      }}
                        onMouseEnter={e => { e.target.style.background = '#16a34a'; e.target.style.color = 'white'; }}
                        onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#16a34a'; }}
                      >View</Link>
                      {user?.role === 'buyer' && (
                        <button onClick={() => addItem(product, 1)} disabled={product.stock === 0}
                          style={{
                            flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
                            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                            background: product.stock === 0 ? '#e5e7eb' : 'linear-gradient(135deg, #16a34a, #14532d)',
                            color: product.stock === 0 ? '#9ca3af' : 'white',
                            fontWeight: '700', fontSize: '13px',
                          }}>
                          {product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}