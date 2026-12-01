import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import FoodCard from "../../components/FoodCard/FoodCard";
import foods from "../../data/foods";

const categories = foods.filter((food, index) =>
  foods.findIndex((item) => item.category === food.category) === index
);
const housePicks = foods.filter((food) => [1, 2, 3, 4, 11, 13, 14, 15].includes(food.id));

export default function Home() {
  return (
    <main className="store-shell">
      <Hero />
      <section className="store-section" aria-labelledby="category-heading">
        <h2 id="category-heading">What are you craving?</h2>
        <div className="store-category-grid">
          {categories.map(({ category, image }) => (
            <Link key={category} to={`/menu?category=${encodeURIComponent(category)}`}>
              <img src={image} alt="" loading="lazy" />
              <span>{category}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="store-section" aria-labelledby="featured-heading">
        <div className="store-section-heading">
          <h2 id="featured-heading">The house picks</h2>
          <Link className="store-text-link" to="/menu">View menu ↗</Link>
        </div>
        <div className="store-grid">
          {housePicks.map((food) => <FoodCard key={food.id} {...food} />)}
        </div>
      </section>
    </main>
  );
}
