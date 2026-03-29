import { useState }            from 'react';
import { useNavigate, Link }   from 'react-router-dom';
import { useCart }             from '../../context/CartContext';
import { useAuth }             from '../../context/AuthContext';
import { orderService }        from '../../services/orderService';

export default function Checkout() {
  const { user } = useAuth();
  const {
    items, selected, selectedItems,
    toggleSelect, selectAll, deselectAll,
    removeItem, updateQty, clearCart, total
  } = useCart();

  const navigate = useNavigate();
  const [step, setStep]       = useState(1); // 1 = select items, 2 = fill form
  const [form, setForm]       = useState({
    delivery_address: user?.address || '',
    payment_method:   'cod',
    notes:            '',
    recipient_name:   user?.name    || '',
    recipient_phone:  user?.phone   || '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleProceed = () => {
    if (selectedItems.length === 0) { setError('Please select at least one item.'); return; }
    setError('');
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const payload = {
        delivery_address: form.delivery_address,
        payment_method:   form.payment_method,
        notes:            form.notes,
        items: selectedItems.map((i) => ({
          product_id: i.product.id,
          quantity:   i.quantity,
        })),
      };
      const res = await orderService.create(payload);
      clearCart();
      navigate(`/orders/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order.');
    } finally { setLoading(false); }
  };

  const allSelected = items.length > 0 && selected.length === items.length;

  const paymentMethods = [
    { value: 'cod',   label: 'Cash on Delivery', icon: '💵', desc: 'Pay when your order arrives' },
    { value: 'gcash', label: 'GCash',             icon: '📱', desc: 'Pay via GCash mobile wallet' },
    { value: 'bank',  label: 'Bank Transfer',     icon: '🏦', desc: 'Pay via bank transfer' },
  ];

  const inputStyle = {
    width: '100%', padding: '12px 14px',
    border: '2px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'Segoe UI, sans-serif',
    background: 'white',
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', padding: '24px 40px', color: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
          {step === 2 ? (
            <button onClick={() => setStep(1)} style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
              padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
            }}>← Back</button>
          ) : (
            <button onClick={() => navigate('/buyer/products')} style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
              padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'
            }}>← Back</button>
          )}
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '800', margin: 0 }}>
              {step === 1 ? '🧺 My Cart' : '📋 Order Details'}
            </h1>
            <p style={{ margin: '3px 0 0', opacity: 0.8, fontSize: '13px' }}>
              {step === 1
                ? `${items.length} item(s) in cart · ${selectedItems.length} selected`
                : `${selectedItems.length} item(s) · ₱${total.toFixed(2)} total`}
            </p>
          </div>
        </div>

        {/* Step Indicator */}
        <div style={{ maxWidth: '900px', margin: '16px auto 0', display: 'flex', alignItems: 'center', gap: '0' }}>
          {[{ n: 1, label: 'Select Items' }, { n: 2, label: 'Fill Details' }].map((s, i) => (
            <div key={s.n} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: step >= s.n ? 'white' : 'rgba(255,255,255,0.3)',
                  color: step >= s.n ? '#2563eb' : 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '800', fontSize: '13px', flexShrink: 0
                }}>{s.n}</div>
                <span style={{ fontSize: '13px', fontWeight: step >= s.n ? '700' : '500', opacity: step >= s.n ? 1 : 0.6 }}>{s.label}</span>
              </div>
              {i < 1 && <div style={{ flex: 1, height: '2px', background: step >= 2 ? 'white' : 'rgba(255,255,255,0.3)', margin: '0 12px' }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '28px 20px' }}>

        {/* Empty Cart */}
        {items.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: '#9ca3af' }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>🛒</div>
            <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Your cart is empty.</p>
            <Link to="/buyer/products" style={{ background: 'linear-gradient(135deg, #2563eb, #1e3a5f)', color: 'white', padding: '12px 28px', borderRadius: '10px', fontWeight: '700', textDecoration: 'none' }}>
              Browse Products
            </Link>
          </div>
        )}

        {/* STEP 1 — Select Items */}
        {items.length > 0 && step === 1 && (
          <div>
            {/* Select All */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <button type="button" onClick={allSelected ? deselectAll : selectAll}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 16px', borderRadius: '10px',
                  border: '2px solid #2563eb',
                  background: allSelected ? '#2563eb' : 'white',
                  color: allSelected ? 'white' : '#2563eb',
                  fontWeight: '700', fontSize: '13px', cursor: 'pointer'
                }}>
                <span>{allSelected ? '☑' : '☐'}</span>
                {allSelected ? 'Deselect All' : 'Select All'}
              </button>
              <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>
                {selectedItems.length} of {items.length} selected
              </span>
            </div>

            {/* Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              {items.map((item) => {
                const isSelected = selected.includes(item.product.id);
                return (
                  <div key={item.product.id} style={{
                    background: 'white', borderRadius: '14px', padding: '16px',
                    border: `2px solid ${isSelected ? '#2563eb' : '#e5e7eb'}`,
                    background: isSelected ? '#eff6ff' : 'white',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '14px',
                  }}>

                    {/* Checkbox */}
                    <div onClick={() => toggleSelect(item.product.id)}
                      style={{
                        width: '24px', height: '24px', borderRadius: '6px', flexShrink: 0,
                        border: `2px solid ${isSelected ? '#2563eb' : '#d1d5db'}`,
                        background: isSelected ? '#2563eb' : 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', transition: 'all 0.2s'
                      }}>
                      {isSelected && <span style={{ color: 'white', fontSize: '14px', fontWeight: '900' }}>✓</span>}
                    </div>

                    {/* Image */}
                    {item.product.image ? (
                      <img src={`http://127.0.0.1:8000/storage/${item.product.image}`} alt={item.product.name}
                        style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                    ) : (
                      <div style={{ width: '60px', height: '60px', borderRadius: '10px', background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', flexShrink: 0 }}>🥦</div>
                    )}

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '800', color: '#111827', fontSize: '15px' }}>{item.product.name}</div>
                      <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
                        ₱{item.product.price}/{item.product.unit} · {item.product.farmer?.name || 'Farmer'}
                      </div>
                      <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
                          <button type="button" onClick={() => updateQty(item.product.id, item.quantity - 1)}
                            style={{ width: '32px', height: '32px', border: 'none', background: '#f8fafc', cursor: 'pointer', fontSize: '16px', fontWeight: '700' }}>−</button>
                          <span style={{ width: '36px', textAlign: 'center', fontSize: '14px', fontWeight: '800' }}>{item.quantity}</span>
                          <button type="button" onClick={() => updateQty(item.product.id, item.quantity + 1)}
                            style={{ width: '32px', height: '32px', border: 'none', background: '#f8fafc', cursor: 'pointer', fontSize: '16px', fontWeight: '700' }}>+</button>
                        </div>
                        <span style={{ fontSize: '13px', color: '#9ca3af' }}>× ₱{item.product.price}</span>
                      </div>
                    </div>

                    {/* Subtotal + Remove */}
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontWeight: '900', color: '#16a34a', fontSize: '16px' }}>
                        ₱{(item.product.price * item.quantity).toFixed(2)}
                      </div>
                      <button type="button" onClick={() => removeItem(item.product.id)}
                        style={{ marginTop: '8px', background: '#fef2f2', border: 'none', color: '#ef4444', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: '700', fontSize: '12px' }}>
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Error */}
            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>
                ⚠️ {error}
              </div>
            )}

            {/* Selected Summary + Proceed */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '20px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', border: '2px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>{selectedItems.length} item(s) selected</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#16a34a', marginTop: '2px' }}>₱{total.toFixed(2)}</div>
                </div>
                <button type="button" onClick={handleProceed}
                  disabled={selectedItems.length === 0}
                  style={{
                    padding: '14px 32px', borderRadius: '12px', border: 'none',
                    background: selectedItems.length === 0 ? '#e5e7eb' : 'linear-gradient(135deg, #2563eb, #1e3a5f)',
                    color: selectedItems.length === 0 ? '#9ca3af' : 'white',
                    fontWeight: '800', fontSize: '15px',
                    cursor: selectedItems.length === 0 ? 'not-allowed' : 'pointer',
                    boxShadow: selectedItems.length === 0 ? 'none' : '0 6px 20px rgba(37,99,235,0.4)',
                  }}>
                  Proceed to Order →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 — Fill Details */}
        {items.length > 0 && step === 2 && (
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '20px' }}>

              {/* LEFT — Form */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Delivery Details */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                  <h2 style={{ margin: '0 0 18px', fontSize: '16px', fontWeight: '800', color: '#111827' }}>📍 Delivery Details</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Recipient Name *</label>
                      <input type="text" name="recipient_name" value={form.recipient_name} onChange={handleChange} required
                        placeholder="Full name" style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#2563eb'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Phone Number *</label>
                      <input type="text" name="recipient_phone" value={form.recipient_phone} onChange={handleChange} required
                        placeholder="09XXXXXXXXX" style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#2563eb'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Delivery Address *</label>
                      <textarea name="delivery_address" value={form.delivery_address} onChange={handleChange} required rows={3}
                        placeholder="House No., Street, Barangay, City, Province"
                        style={{ ...inputStyle, resize: 'vertical' }}
                        onFocus={e => e.target.style.borderColor = '#2563eb'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontWeight: '700', color: '#374151', marginBottom: '6px', fontSize: '13px' }}>Order Notes (optional)</label>
                      <input type="text" name="notes" value={form.notes} onChange={handleChange}
                        placeholder="Special instructions for the farmer..."
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#2563eb'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                  <h2 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: '800', color: '#111827' }}>💳 Payment Method</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {paymentMethods.map(pm => (
                      <div key={pm.value} onClick={() => setForm({ ...form, payment_method: pm.value })}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '14px',
                          padding: '14px 16px', borderRadius: '12px', cursor: 'pointer',
                          border: `2px solid ${form.payment_method === pm.value ? '#2563eb' : '#e5e7eb'}`,
                          background: form.payment_method === pm.value ? '#eff6ff' : 'white',
                          transition: 'all 0.2s',
                        }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: form.payment_method === pm.value ? '#dbeafe' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                          {pm.icon}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '800', color: '#111827', fontSize: '14px' }}>{pm.label}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>{pm.desc}</div>
                        </div>
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${form.payment_method === pm.value ? '#2563eb' : '#d1d5db'}`, background: form.payment_method === pm.value ? '#2563eb' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {form.payment_method === pm.value && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', display: 'block' }} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT — Order Summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', position: 'sticky', top: '76px' }}>
                  <h2 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: '800', color: '#111827' }}>📋 Order Summary</h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                    {selectedItems.map(item => (
                      <div key={item.product.id} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        {item.product.image ? (
                          <img src={`http://127.0.0.1:8000/storage/${item.product.image}`} alt={item.product.name}
                            style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
                        ) : (
                          <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>🥦</div>
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: '700', color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.product.name}</div>
                          <div style={{ fontSize: '12px', color: '#9ca3af' }}>× {item.quantity} {item.product.unit}</div>
                        </div>
                        <div style={{ fontWeight: '800', color: '#16a34a', fontSize: '13px', flexShrink: 0 }}>
                          ₱{(item.product.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '2px solid #e5e7eb', paddingTop: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', color: '#6b7280' }}>Subtotal</span>
                      <span style={{ fontSize: '13px', fontWeight: '700' }}>₱{total.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ fontSize: '13px', color: '#6b7280' }}>Delivery Fee</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#16a34a' }}>Free</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid #e5e7eb' }}>
                      <span style={{ fontSize: '16px', fontWeight: '800' }}>Total</span>
                      <span style={{ fontSize: '22px', fontWeight: '900', color: '#16a34a' }}>₱{total.toFixed(2)}</span>
                    </div>
                  </div>

                  {error && (
                    <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', fontWeight: '600', marginTop: '12px' }}>
                      ⚠️ {error}
                    </div>
                  )}

                  <button type="submit" disabled={loading}
                    style={{
                      width: '100%', padding: '15px', marginTop: '16px',
                      background: loading ? '#d1d5db' : 'linear-gradient(135deg, #2563eb, #1e3a5f)',
                      color: 'white', border: 'none', borderRadius: '12px',
                      fontSize: '15px', fontWeight: '800',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      boxShadow: loading ? 'none' : '0 6px 20px rgba(37,99,235,0.4)',
                    }}>
                    {loading ? '⏳ Placing Order...' : `🛒 Place Order · ₱${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}