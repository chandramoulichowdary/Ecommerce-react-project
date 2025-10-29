import React from 'react';
import { useCart } from '../../context/CartContext';

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cartItems.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);

  return (
    <div className="container py-4">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <ul className="list-group mb-3">
            {cartItems.map((it) => (
              <li className="list-group-item d-flex align-items-center" key={it.id}>
                <img src={it.thumbnail} alt={it.title} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6, marginRight: 12 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{it.title}</div>
                  <div>Price: ${it.price}</div>
                </div>
                <div className="d-flex align-items-center">
                  <input
                    type="number"
                    min={1}
                    value={it.quantity || 1}
                    onChange={(e) => updateQuantity(it.id, Math.max(1, Number(e.target.value) || 1))}
                    style={{ width: 70, marginRight: 12 }}
                  />
                  <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(it.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <strong>Total: ${total.toFixed(2)}</strong>
            </div>
            <div>
              <button className="btn btn-secondary me-2" onClick={clearCart}>Clear</button>
              <button className="btn btn-primary">Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
