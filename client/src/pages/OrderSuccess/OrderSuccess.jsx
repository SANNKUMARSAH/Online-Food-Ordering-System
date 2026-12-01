import { Link } from "react-router-dom";

const OrderSuccess = () => {
  const orderId = Math.floor(Math.random() * 1000000);

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">

      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-xl w-full text-center">

        <div className="text-7xl mb-6">
          🎉
        </div>

        <h1 className="text-4xl font-bold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Thank you for ordering with
          <span className="text-orange-500 font-bold">
            {" "}FoodExpress
          </span>
        </p>

        <div className="mt-8 bg-orange-100 rounded-xl p-5">

          <h2 className="text-xl font-semibold">
            Order ID
          </h2>

          <p className="text-2xl font-bold text-orange-600 mt-2">
            #{orderId}
          </p>

        </div>

        <div className="mt-8 space-y-4">

          <Link
            to="/menu"
            className="block w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/profile"
            className="block w-full border border-orange-500 text-orange-500 py-3 rounded-lg hover:bg-orange-100 transition"
          >
            View My Orders
          </Link>

          <Link
            to="/"
            className="block text-gray-600 hover:text-orange-500 mt-4"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;