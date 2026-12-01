import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useState } from "react";
import axios from "axios";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});

  const deliveryCharge = totalPrice >= 499 ? 0 : 49;
  const gst = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + deliveryCharge + gst;

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errs.phone = "Valid 10-digit phone required";
    if (!form.address.trim()) errs.address = "Address is required";
    return errs;
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        userId: "Guest",
        customerInfo: form,
        paymentMethod,
        foods: cartItems.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        subtotal: totalPrice,
        deliveryCharge,
        gst,
        totalPrice: grandTotal,
      };

      const api = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000" : "");
      if (api) {
        await axios.post(`${api.replace(/\/$/, "")}/api/orders/create`, orderData, { timeout: 3000 });
      }

      clearCart();
      navigate("/order-success");
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-content min-h-screen flex flex-col items-center justify-center gap-6">
        <p style={{ fontSize: "3rem" }}>🛒</p>
        <h1 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 700 }}>Your cart is empty</h1>
        <Link to="/menu">
          <button className="glass-btn" style={{ padding: "12px 28px" }}>Go to Menu</button>
        </Link>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
  };

  return (
    <div className="page-content min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#fff", textAlign: "center", marginBottom: "2rem" }}>
          Checkout
        </h1>

        {!import.meta.env.VITE_API_URL && !import.meta.env.DEV && (
          <p className="text-center mb-4">Demo checkout. Orders and payments are not submitted.</p>
        )}
        <form onSubmit={handleOrder}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Delivery Address */}
            <div className="glass" style={{ padding: "28px", borderRadius: "24px" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
                📍 Delivery Address
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <input
                    name="name"
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={handleChange}
                    style={{ ...inputStyle, borderColor: errors.name ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.2)" }}
                  />
                  {errors.name && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.name}</p>}
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={handleChange}
                    style={{ ...inputStyle, borderColor: errors.email ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.2)" }}
                  />
                  {errors.email && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.email}</p>}
                </div>

                <div>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number (10 digits) *"
                    value={form.phone}
                    onChange={handleChange}
                    style={{ ...inputStyle, borderColor: errors.phone ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.2)" }}
                  />
                  {errors.phone && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.phone}</p>}
                </div>

                <div>
                  <textarea
                    name="address"
                    rows="3"
                    placeholder="Full Delivery Address *"
                    value={form.address}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical", borderColor: errors.address ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.2)" }}
                  />
                  {errors.address && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.address}</p>}
                </div>
              </div>

              {/* Payment Method */}
              <div style={{ marginTop: "24px" }}>
                <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: "14px", fontSize: "1.1rem" }}>
                  💳 Payment Method
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    { value: "COD", label: "💵 Cash on Delivery" },
                    { value: "UPI", label: "📱 UPI Payment" },
                    { value: "CARD", label: "💳 Credit / Debit Card" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="glass"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "14px 18px",
                        borderRadius: "14px",
                        cursor: "pointer",
                        border: paymentMethod === opt.value
                          ? "1px solid rgba(249,115,22,0.6)"
                          : "1px solid rgba(255,255,255,0.1)",
                        background: paymentMethod === opt.value
                          ? "rgba(249,115,22,0.15)"
                          : "rgba(255,255,255,0.05)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <input
                        type="radio"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        style={{ accentColor: "#f97316" }}
                      />
                      <span style={{ color: "#fff", fontWeight: 500 }}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="glass" style={{ padding: "28px", borderRadius: "24px" }}>
                <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
                  🧾 Order Summary
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "280px", overflowY: "auto" }}>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        paddingBottom: "10px",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <div>
                        <span style={{ color: "#fff", fontWeight: 500 }}>{item.name}</span>
                        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", marginLeft: "8px" }}>×{item.quantity}</span>
                      </div>
                      <span style={{ color: "#f97316", fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.6)" }}>
                    <span>Subtotal</span><span style={{ color: "#fff" }}>₹{totalPrice}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.6)" }}>
                    <span>Delivery</span>
                    <span style={{ color: deliveryCharge === 0 ? "#22c55e" : "#fff" }}>
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.6)" }}>
                    <span>GST (5%)</span><span style={{ color: "#fff" }}>₹{gst}</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                      paddingTop: "12px",
                      fontSize: "1.2rem",
                      fontWeight: 800,
                      color: "#fff",
                    }}
                  >
                    <span>Grand Total</span>
                    <span style={{ color: "#f97316" }}>₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="glass-btn"
                  style={{
                    width: "100%",
                    padding: "16px",
                    fontSize: "16px",
                    marginTop: "24px",
                    opacity: loading ? 0.7 : 1,
                  }}
                >
                  {loading ? "Placing Order..." : "🎉 Place Order"}
                </button>

                <Link to="/cart" style={{ display: "block", textAlign: "center", marginTop: "12px", color: "rgba(255,255,255,0.4)", fontSize: "14px" }}>
                  ← Back to Cart
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
