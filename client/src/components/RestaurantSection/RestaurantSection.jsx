import RestaurantCard from "../RestaurantCard/RestaurantCard";

const restaurants = [
  {
    id: 1,
    name: "Burger King",
    rating: "4.5",
    time: "25 min",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=700",
  },
  {
    id: 2,
    name: "Pizza Hut",
    rating: "4.7",
    time: "30 min",
    location: "Lucknow",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700",
  },
  {
    id: 3,
    name: "KFC",
    rating: "4.6",
    time: "20 min",
    location: "Kanpur",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700",
  },
];

const RestaurantSection = () => {
  return (
    <section className="max-w-7xl mx-auto py-16 px-6">

      <h2 className="text-4xl font-bold text-center mb-10">
        🏪 Top Restaurants
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            {...restaurant}
          />
        ))}

      </div>

    </section>
  );
};

export default RestaurantSection;