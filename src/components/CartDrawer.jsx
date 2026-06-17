import React, { useState, useMemo } from 'react';
import { X, ShoppingCart, Percent, AlertCircle, CreditCard, ShieldCheck } from 'lucide-react';
import { coupons } from '../data/mockData';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  addToCart,
  removeFromCart,
  onPlaceOrder
}) {
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [deliveryTip, setDeliveryTip] = useState(0);
  const [paymentStep, setPaymentStep] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('upi');

  // Calculate base item total
  const itemTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  // Standard charges
  const deliveryCharge = activeCoupon?.code === 'FREEPASS' ? 0 : 40;
  const packagingFee = 15;
  const taxes = Math.round(itemTotal * 0.05); // 5% GST

  // Calculate discount based on active coupon
  const discount = useMemo(() => {
    if (!activeCoupon) return 0;
    if (activeCoupon.discountType === 'percentage') {
      const calculated = Math.round(itemTotal * (activeCoupon.discountValue / 100));
      return Math.min(calculated, activeCoupon.maxDiscount || Infinity);
    }
    if (activeCoupon.discountType === 'flat') {
      return activeCoupon.discountValue;
    }
    return 0; // free delivery already set deliveryCharge to 0
  }, [activeCoupon, itemTotal]);

  // Calculate grand total
  const grandTotal = Math.max(0, itemTotal + deliveryCharge + packagingFee + taxes + deliveryTip - discount);

  if (!isOpen) return null;

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponCode).trim().toUpperCase();
    setCouponError('');
    
    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    const matchingCoupon = coupons.find(c => c.code === code);
    
    if (!matchingCoupon) {
      setCouponError('Invalid coupon code.');
      return;
    }

    if (itemTotal < matchingCoupon.minOrder) {
      setCouponError(`Min order value for this coupon is ₹${matchingCoupon.minOrder}.`);
      return;
    }

    setActiveCoupon(matchingCoupon);
    setCouponCode(code);
  };

  const handleRemoveCoupon = () => {
    setActiveCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  const handlePlaceOrder = () => {
    const orderDetails = {
      items: cart,
      bill: {
        itemTotal,
        discount,
        deliveryCharge,
        taxes,
        packagingFee,
        deliveryTip,
        grandTotal
      },
      paymentMethod: selectedPayment
    };
    onPlaceOrder(orderDetails);
    // Reset local states
    setPaymentStep(false);
    setActiveCoupon(null);
    setCouponCode('');
    setDeliveryTip(0);
  };

  return (
    <>
      {/* Background Overlay */}
      <div className="cart-overlay-bg" onClick={onClose} />

      {/* Cart Slider Panel */}
      <div className="cart-drawer">
        
        {/* Header */}
        <div className="cart-header">
          <h2>
            <ShoppingCart size={20} className="text-primary" style={{ color: 'var(--primary)' }} />
            <span>Your Cart</span>
          </h2>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {/* Dynamic Inner Panel depending on Payment Step */}
        {!paymentStep ? (
          <>
            {/* Standard Cart Review */}
            <div className="cart-items-container">
              {cart.length === 0 ? (
                <div className="empty-cart-state">
                  <div style={{ fontSize: '48px' }}>🍲</div>
                  <h3>Your cart is empty</h3>
                  <p>Add items from the menu to build your delicious meal.</p>
                  <button 
                    onClick={onClose}
                    className="filter-btn" 
                    style={{ marginTop: '12px', border: '1px solid var(--primary)', color: 'var(--primary)', backgroundColor: 'var(--bg-card)' }}
                  >
                    Browse Restaurants
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items List */}
                  <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px' }}>Items Added</h3>
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item-row">
                        <div className="cart-item-title">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div className={`veg-indicator ${!item.isVeg ? 'non-veg' : ''}`} style={{ flexShrink: 0 }} />
                            <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.name}</span>
                          </div>
                        </div>
                        
                        {/* Quantity controls */}
                        <div className="cart-item-control">
                          <button onClick={() => removeFromCart(item.id)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => addToCart(item, item.restaurantId)}>+</button>
                        </div>
                        
                        {/* Final Item Cost */}
                        <div className="cart-item-price">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Tip Section */}
                  <div className="tips-section" style={{ marginBottom: '24px' }}>
                    <div className="tips-title">Tip your delivery partner</div>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      100% of this tip goes to the rider supporting your delivery.
                    </p>
                    <div className="tips-options">
                      {[10, 20, 30, 50].map((amount) => (
                        <button
                          key={amount}
                          className={`tip-btn ${deliveryTip === amount ? 'active' : ''}`}
                          onClick={() => setDeliveryTip(deliveryTip === amount ? 0 : amount)}
                        >
                          ₹{amount}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Coupon Application Box */}
                  <div className="coupon-section" style={{ marginBottom: '16px' }}>
                    <h4>Apply Promo Coupon</h4>
                    {!activeCoupon ? (
                      <>
                        <div className="coupon-input-group">
                          <input
                            type="text"
                            className="coupon-input"
                            placeholder="Enter Code (e.g. BITE50)"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                          />
                          <button 
                            className="coupon-apply-btn"
                            onClick={() => handleApplyCoupon()}
                          >
                            Apply
                          </button>
                        </div>
                        {couponError && (
                          <div className="coupon-feedback error" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <AlertCircle size={12} />
                            <span>{couponError}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <div 
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: 'var(--bg-card)',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid var(--green)'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--green)' }}>
                            {activeCoupon.code} Applied!
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            Saved ₹{discount || 'Delivery Charge'}
                          </div>
                        </div>
                        <button 
                          onClick={handleRemoveCoupon}
                          style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    {/* Quick Select Coupons */}
                    {!activeCoupon && (
                      <div style={{ marginTop: '12px' }}>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>Available Offers:</p>
                        <div className="available-coupons">
                          {coupons.map((c) => (
                            <div 
                              key={c.code} 
                              className="coupon-badge"
                              onClick={() => handleApplyCoupon(c.code)}
                            >
                              <code>{c.code}</code>
                              <span className="coupon-badge-desc">{c.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Detailed Bill Summary */}
                  <div className="bill-section">
                    <div className="bill-row">
                      <span>Item Total</span>
                      <span>₹{itemTotal}</span>
                    </div>
                    {discount > 0 && (
                      <div className="bill-row discount">
                        <span>Coupon Discount</span>
                        <span>-₹{discount}</span>
                      </div>
                    )}
                    <div className="bill-row">
                      <span>Delivery Charge</span>
                      <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
                    </div>
                    <div className="bill-row">
                      <span>Restaurant Packaging Charge</span>
                      <span>₹{packagingFee}</span>
                    </div>
                    <div className="bill-row">
                      <span>Govt Taxes (5% GST)</span>
                      <span>₹{taxes}</span>
                    </div>
                    {deliveryTip > 0 && (
                      <div className="bill-row" style={{ color: 'var(--orange)', fontWeight: 500 }}>
                        <span>Rider Tip</span>
                        <span>₹{deliveryTip}</span>
                      </div>
                    )}
                    <div className="bill-row total">
                      <span>Grand Total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Cart Footer Checkout Trigger */}
            {cart.length > 0 && (
              <div className="cart-footer">
                <button className="checkout-btn" onClick={() => setPaymentStep(true)}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        ) : (
          /* Payment Simulation Panel */
          <div className="payment-modal">
            <h3 className="payment-title">Select Payment Mode</h3>
            
            <div className="payment-options-list">
              <div 
                className={`payment-option-card ${selectedPayment === 'upi' ? 'active' : ''}`}
                onClick={() => setSelectedPayment('upi')}
              >
                <div className="payment-option-radio" />
                <div className="payment-option-info">
                  <span className="payment-option-name">UPI (GPay / PhonePe / Paytm)</span>
                  <span className="payment-option-desc">Instant secure pay from mobile</span>
                </div>
              </div>

              <div 
                className={`payment-option-card ${selectedPayment === 'card' ? 'active' : ''}`}
                onClick={() => setSelectedPayment('card')}
              >
                <div className="payment-option-radio" />
                <div className="payment-option-info">
                  <span className="payment-option-name">Credit or Debit Card</span>
                  <span className="payment-option-desc">Visa, Mastercard, RuPay supported</span>
                </div>
              </div>

              <div 
                className={`payment-option-card ${selectedPayment === 'cod' ? 'active' : ''}`}
                onClick={() => setSelectedPayment('cod')}
              >
                <div className="payment-option-radio" />
                <div className="payment-option-info">
                  <span className="payment-option-name">Cash on Delivery (COD)</span>
                  <span className="payment-option-desc">Pay cash or UPI on delivery</span>
                </div>
              </div>
            </div>

            {/* Simulated Secure Seal */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-input)',
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginBottom: '20px'
              }}
            >
              <ShieldCheck size={16} className="text-primary" style={{ color: 'var(--green)' }} />
              <span>100% Secure SSL encrypted gateway payment simulation</span>
            </div>

            {/* Bill Summary Confirmation */}
            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontWeight: 700, fontSize: '16px' }}>
                <span>To Pay:</span>
                <span>₹{grandTotal}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="filter-btn" 
                  style={{ flex: 1, padding: '12px' }}
                  onClick={() => setPaymentStep(false)}
                >
                  Back to Bill
                </button>
                <button 
                  className="checkout-btn" 
                  style={{ flex: 2, padding: '12px' }}
                  onClick={handlePlaceOrder}
                >
                  Pay & Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
