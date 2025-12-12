import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import '../styles/CartPage.css';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);
  const navigate = useNavigate();

  const shippingCost = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shippingCost;

  const handlePayment = (e) => {
    e.preventDefault();
    alert('¡Pago procesado con éxito! Gracias por tu compra.');
    clearCart();
    navigate('/');
  };

  return (
    <div className="cart-page">
      <h1>{isCheckout ? 'Proceso de Pago' : 'Tu Carrito'}</h1>
      {cartItems.length === 0 && !isCheckout ? (
        <div className="empty-cart-container">
          <p>Tu carrito está vacío.</p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Ir a la tienda
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {isCheckout ? (
              <div className="checkout-form">
                <h2>Información de Pago</h2>
                <form onSubmit={handlePayment}>
                  <div className="form-group">
                    <label htmlFor="cardName">Nombre del titular</label>
                    <input type="text" id="cardName" required placeholder="Juan Pérez" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cardNumber">Número de tarjeta</label>
                    <input type="text" id="cardNumber" required placeholder="**** **** **** ****" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="expiryDate">Expiración</label>
                      <input type="text" id="expiryDate" required placeholder="MM/AA" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cvv">CVV</label>
                      <input type="text" id="cvv" required placeholder="123" />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={() => setIsCheckout(false)}>Volver al Carrito</button>
                    <button type="submit" className="btn btn-primary">Pagar Ahora</button>
                  </div>
                </form>
              </div>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="cart-page-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p>Precio: ${(item.salePrice || item.price).toFixed(2)}</p>
                  </div>
                  <div className="item-quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}><FiMinus /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}><FiPlus /></button>
                  </div>
                  <div className="item-total">
                    ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                  </div>
                  <button className="item-remove" onClick={() => removeFromCart(item.id)}>
                    <FiTrash2 />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="cart-summary">
            <h2>Resumen de Compra</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Envío</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {!isCheckout && (
              <div className="summary-actions">
                <button 
                  className="proceed-checkout-btn" 
                  onClick={() => setIsCheckout(true)}
                  disabled={cartItems.length === 0}
                >
                  Proceder al Pago
                </button>
                <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
                  Seguir Comprando
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
