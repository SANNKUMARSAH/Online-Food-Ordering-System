import { useNavigate } from "react-router-dom";

const categories = [
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍔", label: "Burger" },
  { emoji: "🍗", label: "Chicken" },
  { emoji: "🍛", label: "Biryani" },
  { emoji: "🥤", label: "Drinks" },
  { emoji: "🍰", label: "Dessert" },
  { emoji: "🌮", label: "Snacks" },
  { emoji: "🥗", label: "Healthy" },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="section-heading">🍽 Popular Categories</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() => navigate(`/menu?search=${cat.label}`)}
            className="glass-pill"
            style={{
              padding: "16px 8px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              border: "none",
              color: "#fff",
              width: "100%",
            }}
          >
            <span style={{ fontSize: "2rem" }}>{cat.emoji}</span>
            <span style={{ fontSize: "12px", fontWeight: 600 }}>{cat.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Categories;
