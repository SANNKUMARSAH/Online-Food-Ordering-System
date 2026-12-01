import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <div className="flex flex-col md:flex-row items-center gap-8">

          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              user?.name || "User"
            )}&background=f97316&color=fff&size=200`}
            alt="Profile"
            className="w-40 h-40 rounded-full border-4 border-orange-500"
          />

          <div>

            <h1 className="text-4xl font-bold">
              {user?.name}
            </h1>

            <p className="text-gray-600 mt-2">
              📧 {user?.email}
            </p>

            <p className="text-gray-600 mt-2">
              📱 {user?.phone}
            </p>

            <p className="text-gray-600 mt-2">
              📍 {user?.address}
            </p>

          </div>

        </div>

        <hr className="my-10" />

        <h2 className="text-3xl font-bold mb-6">
          My Orders
        </h2>

        <div className="space-y-5">

          <div className="border rounded-xl p-5 flex justify-between">

            <div>
              <h3 className="font-bold text-xl">
                Cheese Burger
              </h3>

              <p className="text-gray-500">
                Order ID : #1001
              </p>
            </div>

            <div className="text-right">
              <p className="text-orange-500 font-bold">
                ₹299
              </p>

              <p className="text-green-600">
                Delivered
              </p>
            </div>

          </div>

          <div className="border rounded-xl p-5 flex justify-between">

            <div>
              <h3 className="font-bold text-xl">
                Chicken Pizza
              </h3>

              <p className="text-gray-500">
                Order ID : #1002
              </p>
            </div>

            <div className="text-right">
              <p className="text-orange-500 font-bold">
                ₹499
              </p>

              <p className="text-yellow-500">
                Preparing
              </p>
            </div>

          </div>

        </div>

        <div className="mt-10 flex gap-4">

          <Link
            to="/menu"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
          >
            Order More
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
};

export default Profile;