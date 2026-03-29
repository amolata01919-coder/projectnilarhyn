import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductDetail() {
  const { id }      = useParams();
  const { user }    = useAuth();
  const { addItem } = useCart();
  const navigate    = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty]         = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded]     = useState(false);

  useEffect(() => {
    productService.getById(id).then((res) => setProduct(res.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center', color: '#9ca3af' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🌾</div>
        <p style={{ fontSize: '18px', fontWeight: '600' }}>Loading product...</p>
      </div>
    </div>
  );

  if (!product) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ textAlign: 'center', color: '#ef4444' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>❌</div>
        <p style={{ fontSize: '18px', fontWeight: '600' }}>Product not found.</p>
        <Link to="/products" style={{ color: '#16a34a', fontWeight: '700', textDecoration: 'none', marginTop: '12px', display: 'block' }}>← Back to Products</Link>
      </div>
    </div>
  );

  const handleAddToCart = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    navigate('/checkout');
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #14532d, #16a34a)', padding: '20px 40px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Link to="/products" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>
            ← Back to Products
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 20px' }}>
        <div style={{ background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.10)', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>

          {/* Image */}
          <div style={{ position: 'relative' }}>
            {product.image ? (
              <img
                src={`http://127.0.0.1:8000/storage/${product.image}`}
                alt={product.name}
                style={{ width: '100%', height: '100%', minHeight: '400px', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ width: '100%', minHeight: '400px', background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '100px' }}>🥦</div>
            )}
            <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'rgba(255,255,255,0.95)', color: '#16a34a', fontWeight: '800', fontSize: '12px', padding: '6px 14px', borderRadius: '20px', textTransform: 'uppercase' }}>
              {product.category?.name || 'Uncategorized'}
            </div>
            <div style={{ position: 'absolute', top: '16px', right: '16px', background: product.stock > 0 ? 'rgba(22,163,74,0.9)' : 'rgba(239,68,68,0.9)', color: 'white', fontWeight: '800', fontSize: '12px', padding: '6px 14px', borderRadius: '20px' }}>
              {product.stock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
            </div>
          </div>

          {/* Details */}
          <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: '900', color: '#111827', margin: '0 0 8px' }}>{product.name}</h1>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.7, margin: '0 0 24px' }}>
                {product.description || 'No description provided.'}
              </p>
              <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', border: '2px solid #bbf7d0', borderRadius: '14px', padding: '16px 20px', marginBottom: '20px' }}>
                <div style={{ fontSize: '32px', fontWeight: '900', color: '#16a34a' }}>
                  ₱{product.price}
                  <span style={{ fontSize: '16px', fontWeight: '600', color: '#6b7280' }}> / {product.unit}</span>
                </div>
                <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>{product.stock} {product.unit}(s) available</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '24px' }}>
                {[
                  { icon: '🌾', label: 'Farmer',    value: product.farmer?.name || 'N/A' },
                  { icon: '📍', label: 'Location',  value: product.farmer?.address || product.location || 'N/A' },
                  { icon: '📦', label: 'Unit',      value: product.unit },
                  { icon: '📅', label: 'Harvested', value: product.harvest_date || 'N/A' },
                ].map(info => (
                  <div key={info.label} style={{ background: '#f8fafc', borderRadius: '10px', padding: '10px 14px', border: '1px solid #e5e7eb' }}>
                    <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '700', textTransform: 'uppercase', marginBottom: '2px' }}>{info.icon} {info.label}</div>
                    <div style={{ fontSize: '13px', color: '#374151', fontWeight: '600' }}>{info.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Buyer Actions */}
            {user?.role === 'buyer' && product.stock > 0 && (
              <div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '700', color: '#374151', display: 'block', marginBottom: '8px' }}>Quantity</label>
                  <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', width: 'fit-content' }}>
                    <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '44px', height: '44px', border: 'none', background: '#f8fafc', fontSize: '20px', cursor: 'pointer', fontWeight: '700' }}>−</button>
                    <span style={{ width: '56px', textAlign: 'center', fontSize: '16px', fontWeight: '800' }}>{qty}</span>
                    <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ width: '44px', height: '44px', border: 'none', background: '#f8fafc', fontSize: '20px', cursor: 'pointer', fontWeight: '700' }}>+</button>
                  </div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>
                    Subtotal: <strong style={{ color: '#16a34a' }}>₱{(product.price * qty).toFixed(2)}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={handleAddToCart} style={{ flex: 1, padding: '13px', background: added ? '#16a34a' : 'white', color: added ? 'white' : '#16a34a', border: '2px solid #16a34a', borderRadius: '12px', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                    {added ? '✓ Added!' : '🛒 Add to Cart'}
                  </button>
                  <button onClick={handleBuyNow} style={{ flex: 1, padding: '13px', background: 'linear-gradient(135deg, #16a34a, #14532d)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}>
                    ⚡ Buy Now
                  </button>
                </div>
              </div>
            )}

            {!user && (
              <div style={{ background: '#f0fdf4', border: '2px solid #bbf7d0', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <p style={{ margin: 0, color: '#374151', fontSize: '14px' }}>
                  <Link to="/login" style={{ color: '#16a34a', fontWeight: '800', textDecoration: 'none' }}>Login</Link> to order this product.
                </p>
              </div>
            )}

            {user?.role === 'farmer' && (
              <div style={{ background: '#fffbeb', border: '2px solid #fcd34d', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <p style={{ margin: 0, color: '#92400e', fontSize: '14px', fontWeight: '600' }}>🌾 You are viewing this as a farmer.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}