const RestaurantCard = ({ name, image, rating, time, location }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <img
        src={image}
        alt={name}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <h2 className="text-2xl font-bold">
          {name}
        </h2>

        <div className="flex justify-between mt-3 text-gray-600">
          <span>⭐ {rating}</span>
          <span>🕒 {time}</span>
        </div>

        <p className="mt-3 text-gray-500">
          📍 {location}
        </p>

        <button className="mt-5 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600">
          View Menu
        </button>

      </div>

    </div>
  );
};

export default RestaurantCard;