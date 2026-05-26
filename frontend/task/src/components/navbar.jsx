import { Link } from "react-router-dom";

function Navbar() {

  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");

    window.location.reload();

  };

  return (

    <div className="flex justify-between items-center px-6 py-4 shadow-md sticky top-0 bg-white z-50">

      <Link to="/">
        <h1 className="text-3xl font-bold text-red-500 cursor-pointer">
          Pinterest
        </h1>
      </Link>

      <input
        type="text"
        placeholder="Search..."
        className="border px-4 py-2 rounded-full w-1/2 outline-none"
      />

      <div className="flex gap-3 items-center">

        <Link to="/">
          <button className="border px-4 py-2 rounded-full hover:bg-gray-100">
            Home
          </button>
        </Link>

        {token ? (

          <>

            <Link to="/create">
              <button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600">
                Upload
              </button>
            </Link>

            <Link to="/profile">
              <button className="border px-4 py-2 rounded-full hover:bg-gray-100">
                Profile
              </button>
            </Link>

            <button
              onClick={handleLogout}
              className="border px-4 py-2 rounded-full hover:bg-gray-100"
            >
              Logout
            </button>

          </>

        ) : (

          <>

            <Link to="/login">
              <button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600">
                Login
              </button>
            </Link>

            <Link to="/register">
              <button className="border px-4 py-2 rounded-full hover:bg-gray-100">
                Signup
              </button>
            </Link>

          </>

        )}

      </div>

    </div>

  );
}

export default Navbar;