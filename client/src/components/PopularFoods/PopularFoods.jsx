import FoodCard from "../FoodCard/FoodCard";
import { Link } from "react-router-dom";
import foods from "../../data/foods";

const PopularFoods = () => {
  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#fff" }}>⭐ Popular Foods</h2>
        <Link
          to="/menu"
          style={{
            color: "#f97316",
            fontWeight: 600,
            fontSize: "14px",
            border: "1px solid rgba(249,115,22,0.4)",
            padding: "8px 20px",
            borderRadius: "50px",
            transition: "all 0.3s ease",
          }}
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            id={food.id}
            name={food.name}
            price={food.price}
            image={food.image}
            category={food.category}
            rating={food.rating || "4.5"}
            isVeg={food.isVeg !== undefined ? food.isVeg : true}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularFoods;
