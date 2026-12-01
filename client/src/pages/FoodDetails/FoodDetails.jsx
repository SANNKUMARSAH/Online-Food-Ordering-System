import { useParams, Link } from "react-router-dom";
import foods from "../../data/foods";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

const FoodDetails = () => {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();
  const [added, setAdded] = useState(false);

  const food = foods.find(
    (item) => item.id === Number(id) || String(item.id) === id
  );

  const inCart = cartItems.find((item) => String(item.id) === id || item.id === Number(id));

  const handleAdd = () => {
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (!food) {
    return (
      <div className="page-content min-h-screen flex flex-col items-center justify-center gap-6">
        <p style={{ fontSize: "4rem" }}>😕</p>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#fff" }}>Food Not Found</h1>
        <Link to="/menu">
          <button className="glass-btn" style={{ padding: "12px 28px" }}>Go to Menu</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page-content max-w-6xl mx-auto py-16 px-6">
      <Link to="/menu" style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "2rem" }}>
        ← Back to Menu
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="glass" style={{ padding: "12px", borderRadius: "28px" }}>
          <img
            src={food.image}
            alt={food.name}
            style={{
              width: "100%",
              height: "380px",
              objectFit: "cover",
              borderRadius: "20px",
              display: "block",
            }}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600";
            }}
          />
        </div>

        {/* Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "center" }}>
          {/* Badges */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <span
              style={{
                background: food.isVeg ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)",
                border: `1px solid ${food.isVeg ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
                borderRadius: "50px",
                padding: "4px 14px",
                fontSize: "13px",
                fontWeight: 600,
                color: food.isVeg ? "#22c55e" : "#ef4444",
              }}
            >
              {food.isVeg ? "🟢 Pure Veg" : "🔴 Non-Veg"}
            </span>
            {food.rating && <span
              style={{
                background: "rgba(251,191,36,0.15)",
                border: "1px solid rgba(251,191,36,0.3)",
                borderRadius: "50px",
                padding: "4px 14px",
                fontSize: "13px",
                fontWeight: 600,
                color: "#fbbf24",
              }}
            >
              ⭐ {food.rating} Rating
            </span>}
            <span
              style={{
                background: "rgba(249,115,22,0.15)",
                border: "1px solid rgba(249,115,22,0.3)",
                borderRadius: "50px",
                padding: "4px 14px",
                fontSize: "13px",
                fontWeight: 600,
                color: "#f97316",
              }}
            >
              {food.category}
            </span>
          </div>

          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#fff", lineHeight: 1.2 }}>
            {food.name}
          </h1>

          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.7 }}>
            {food.description || food.name}
          </p>

          <p style={{ fontSize: "2.5rem", fontWeight: 800, color: "#f97316" }}>₹{food.price}</p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
            <button
              onClick={handleAdd}
              className="glass-btn"
              style={{
                padding: "14px 32px",
                fontSize: "16px",
                background: added ? "rgba(34,197,94,0.85)" : "rgba(249,115,22,0.85)",
                borderColor: added ? "rgba(34,197,94,0.5)" : "rgba(249,115,22,0.5)",
              }}
            >
              {added ? "✓ Added to Cart!" : inCart ? "Add More +" : "+ Add to Cart"}
            </button>

            <Link to="/cart">
              <button
                className="glass-btn-outline"
                style={{ padding: "14px 24px", fontSize: "16px" }}
              >
                🛒 View Cart {inCart ? `(${inCart.quantity})` : ""}
              </button>
            </Link>
          </div>

          {/* Features */}
          <div
            className="glass"
            style={{ marginTop: "16px", padding: "16px 20px", borderRadius: "16px" }}
          >
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              {["🚀 30 min delivery", "🌿 Fresh ingredients", "✅ Quality assured"].map((f) => (
                <span key={f} style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>{f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
