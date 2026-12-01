import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import FoodCard from "../../components/FoodCard/FoodCard";
import localFoods from "../../data/foods";

const sortOptions = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0),
};

export default function Menu() {
  const [foods, setFoods] = useState(localFoods);
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const vegOnly = params.get("diet") === "veg";
  const sort = params.get("sort") || "";
  const categories = [...new Set([...localFoods, ...foods].map((food) => food.category).filter(Boolean))];

  useEffect(() => {
    const controller = new AbortController();
    const api = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000" : "");
    if (!api) return;
    axios.get(`${api.replace(/\/$/, "")}/api/foods`, { signal: controller.signal, timeout: 3000 })
      .then(({ data }) => {
        if (Array.isArray(data) && data.length) {
          const serverFoods = data.map((food) => ({ ...food, id: food._id || food.id }));
          const dishKey = (food) => food.name.trim().toLowerCase();
          const serverNames = new Set(serverFoods.map(dishKey));
          setFoods([...serverFoods, ...localFoods.filter((food) => !serverNames.has(dishKey(food)))]);
        }
      })
      .catch(() => { /* Keep the existing local menu fallback. */ });
    return () => controller.abort();
  }, []);

  function updateFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const query = search.trim().toLowerCase();
  const filtered = foods.filter((food) =>
    `${food.name} ${food.category || ""}`.toLowerCase().includes(query) &&
    (!category || food.category === category) &&
    (!vegOnly || food.isVeg === true)
  );
  if (Object.hasOwn(sortOptions, sort)) filtered.sort(sortOptions[sort]);

  return (
    <main className="store-shell store-menu">
      <h1>Explore the menu</h1>
      <div className="store-filters">
        <label>Search dishes<input type="search" value={search} placeholder="Search by name or category" onChange={(event) => updateFilter("search", event.target.value)} /></label>
        <label>Sort by<select value={sort} onChange={(event) => updateFilter("sort", event.target.value)}>
          <option value="">Featured</option><option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option><option value="rating">Top rated</option>
        </select></label>
        <label className="store-toggle"><input type="checkbox" checked={vegOnly} onChange={(event) => updateFilter("diet", event.target.checked ? "veg" : "")} /> Veg only</label>
      </div>
      <div className="store-tabs" aria-label="Menu categories">
        {["", ...categories].map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => updateFilter("category", name)}>{name || "All dishes"}</button>)}
      </div>
      <p className="store-result" role="status">{filtered.length} {filtered.length === 1 ? "dish" : "dishes"}</p>
      {filtered.length ? (
        <div className="store-grid">{filtered.map((food) => <FoodCard key={food.id} {...food} />)}</div>
      ) : (
        <div className="store-empty"><h2>No dishes match your filters</h2><button className="store-add" onClick={() => setParams({})}>Clear filters</button></div>
      )}
    </main>
  );
}
