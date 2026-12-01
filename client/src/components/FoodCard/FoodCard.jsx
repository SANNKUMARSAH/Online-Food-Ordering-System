import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function FoodCard({ id, name, price, image, category, rating, isVeg }) {
  const { addToCart, cartItems, decreaseQuantity, removeFromCart } = useCart();
  const quantity = cartItems.find((item) => item.id === id)?.quantity || 0;
  const add = () => addToCart({ id, name, price, image, category });

  return (
    <article className="store-card">
      <Link className="store-card-photo" to={`/food/${id}`} aria-label={name}>
        <img src={image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />
        {typeof isVeg === "boolean" && <span className="store-diet">{isVeg ? "Veg" : "Non-veg"}</span>}
      </Link>
      <div className="store-card-body">
        <div className="store-card-meta">
          <span>{category}</span>
          {rating && <span aria-label={`${rating} out of 5 stars`}>★ {rating}</span>}
        </div>
        <h3><Link to={`/food/${id}`}>{name}</Link></h3>
        <div className="store-card-actions">
          <strong>₹{price}</strong>
          {quantity > 0 ? (
            <div className="store-stepper">
              <button type="button" aria-label={`Remove one ${name}`} onClick={() => quantity === 1 ? removeFromCart(id) : decreaseQuantity(id)}>−</button>
              <output aria-label={`${name} quantity`}>{quantity}</output>
              <button type="button" aria-label={`Add one ${name}`} onClick={add}>+</button>
            </div>
          ) : (
            <button className="store-add" type="button" aria-label={`Add ${name} to cart`} onClick={add}>+ Add</button>
          )}
        </div>
      </div>
    </article>
  );
}
