import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50 px-4">

      <h1 className="text-8xl font-bold text-orange-500">
        404
      </h1>

      <h2 className="text-3xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mt-3">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
      >
        Back To Home
      </Link>

    </div>
  );
};

export default NotFound;