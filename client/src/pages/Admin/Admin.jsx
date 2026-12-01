import { Link } from "react-router-dom";

const Admin = () => {
  return (
    <div className="min-h-screen bg-orange-50 py-10 px-6">

      <h1 className="text-4xl font-bold text-center text-orange-500 mb-10">
        👨‍💼 Admin Dashboard
      </h1>

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl">🍔</h2>
          <h3 className="text-2xl font-bold mt-3">6</h3>
          <p className="text-gray-500">Total Foods</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl">📦</h2>
          <h3 className="text-2xl font-bold mt-3">12</h3>
          <p className="text-gray-500">Total Orders</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl">👥</h2>
          <h3 className="text-2xl font-bold mt-3">5</h3>
          <p className="text-gray-500">Users</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl">💰</h2>
          <h3 className="text-2xl font-bold mt-3">₹12,450</h3>
          <p className="text-gray-500">Revenue</p>
        </div>

      </div>

      {/* Actions */}
      <div className="mt-12 bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-3xl font-bold mb-8">
          Admin Actions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <button className="bg-orange-500 text-white py-4 rounded-lg hover:bg-orange-600">
            ➕ Add Food
          </button>

          <button className="bg-blue-500 text-white py-4 rounded-lg hover:bg-blue-600">
            📋 Manage Foods
          </button>

          <button className="bg-green-500 text-white py-4 rounded-lg hover:bg-green-600">
            📦 Manage Orders
          </button>

          <button className="bg-purple-500 text-white py-4 rounded-lg hover:bg-purple-600">
            👤 Manage Users
          </button>

        </div>

      </div>

      <div className="text-center mt-10">
        <Link
          to="/"
          className="bg-red-500 text-white px-8 py-3 rounded-lg hover:bg-red-600"
        >
          Back To Home
        </Link>
      </div>

    </div>
  );
};

export default Admin;