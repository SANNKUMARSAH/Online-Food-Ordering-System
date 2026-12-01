import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
    clearCart,
  } = useCart();

  const deliveryCharge = totalPrice >= 499 ? 0 : 49;
  const gst = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + deliveryCharge + gst;

  if (cartItems.length === 0) {
    return (
      <div
        className="page-content min-h-screen flex flex-col items-center justify-center"
        style={{ gap: "1.5rem" }}
      >
        <div style={{ fontSize: "5rem" }}>🛒</div>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#fff" }}>Your Cart is Empty</h1>
        <p style={{ color: "rgba(255,255,255,0.5)" }}>Add some delicious food to your cart!</p>
        <Link to="/menu">
          <button className="glass-btn" style={{ padding: "14px 36px", fontSize: "16px" }}>
            Browse Menu
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page-content max-w-6xl mx-auto py-12 px-6">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#fff" }}>🛒 My Cart</h1>
        <button
          onClick={clearCart}
          style={{
            color: "rgba(239,68,68,0.8)",
            fontSize: "14px",
            fontWeight: 600,
            background: "none",
            border: "1px solid rgba(239,68,68,0.3)",
            padding: "8px 16px",
            borderRadius: "50px",
            cursor: "pointer",
          }}
        >
          Clear All
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div style={{ gridColumn: "span 2 / span 2" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="glass"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "16px",
                  borderRadius: "20px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "12px",
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200";
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 700, color: "#fff", fontSize: "16px" }}>{item.name}</h3>
                  <p style={{ color: "#f97316", fontWeight: 700, marginTop: "4px" }}>
                    ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="glass"
                    style={{
                      width: "32px",
                      height: "32px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      cursor: "pointer",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "#fff",
                      fontSize: "18px",
                      fontWeight: 700,
                      background: "rgba(255,255,255,0.08)",
                    }}
                  >
                    −
                  </button>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: "16px", minWidth: "20px", textAlign: "center" }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="glass-btn"
                    style={{
                      width: "32px",
                      height: "32px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      padding: "0",
                      fontSize: "18px",
                      fontWeight: 700,
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      color: "rgba(239,68,68,0.8)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "18px",
                      padding: "4px",
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="glass" style={{ padding: "24px", borderRadius: "24px" }}>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
              Order Summary
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.7)" }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 600, color: "#fff" }}>₹{totalPrice}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.7)" }}>
                <span>Delivery</span>
                <span style={{ fontWeight: 600, color: deliveryCharge === 0 ? "#22c55e" : "#fff" }}>
                  {deliveryCharge === 0 ? "FREE 🎉" : `₹${deliveryCharge}`}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.7)" }}>
                <span>GST (5%)</span>
                <span style={{ fontWeight: 600, color: "#fff" }}>₹{gst}</span>
              </div>
              {totalPrice < 499 && (
                <p style={{ fontSize: "12px", color: "rgba(249,115,22,0.8)", background: "rgba(249,115,22,0.1)", padding: "8px 12px", borderRadius: "10px" }}>
                  Add ₹{499 - totalPrice} more for FREE delivery!
                </p>
              )}
              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  paddingTop: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "1.2rem",
                  fontWeight: 800,
                  color: "#fff",
                }}
              >
                <span>Grand Total</span>
                <span style={{ color: "#f97316" }}>₹{grandTotal}</span>
              </div>
            </div>

            <Link to="/checkout" style={{ display: "block", marginTop: "20px" }}>
              <button className="glass-btn" style={{ width: "100%", padding: "14px", fontSize: "15px" }}>
                Proceed to Checkout →
              </button>
            </Link>

            <Link to="/menu" style={{ display: "block", textAlign: "center", marginTop: "12px", color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
