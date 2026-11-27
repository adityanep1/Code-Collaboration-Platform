
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-6">

      <h1 className="text-5xl font-bold mb-4">
        CodeCollab
      </h1>

      <p className="text-gray-400 text-center text-lg mb-8">
        Code together. Build together. Collaborate in real time.
      </p>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold"
        >
          Register
        </Link>
      </div>

    </div>
  );
};

export default Landing;
