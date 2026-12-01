import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function searchMenu(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/menu?search=${encodeURIComponent(query)}` : "/menu");
  }

  return (
    <section className="store-hero">
      <img className="store-hero-image" src={import.meta.env.BASE_URL + "food/hero.jpg"} alt="Cheeseburger with lettuce and tomato" fetchPriority="high" />
      <div className="store-hero-copy">
        <p className="store-kicker">FOODEXPRESS / THE MENU</p>
        <h1>Good food.<br /><em>Big cravings.</em></h1>
        <p>From a juicy cheeseburger to a plate of biryani, find what you’re hungry for.</p>
        <form className="store-search" onSubmit={searchMenu} role="search">
          <input type="search" aria-label="Search the menu" placeholder="Try pizza or biryani" value={search} onChange={(event) => setSearch(event.target.value)} />
          <button type="submit">Search</button>
        </form>
        <Link className="store-text-link" to="/menu">Explore the full menu <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
