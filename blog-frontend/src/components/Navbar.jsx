import { Link }
from "react-router-dom";

import { useAuth }
from "../context/AuthContext";

function Navbar() {

    const {

        token,

        logout

    } = useAuth();

    return (

        <nav className="bg-gray-900 text-white">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <h1 className="text-2xl font-bold">

                    Blog App

                </h1>

                {/* Navigation Links */}

                <div className="flex gap-6 items-center">

                    <Link to="/">
                        Home
                    </Link>

                    {

                        token ? (

                            <>

                                {/* Dashboard */}

                                <Link
                                    to="/dashboard"
                                >
                                    Dashboard
                                </Link>

                                {/* Create Post */}

                                <Link
                                    to="/create-post"
                                >
                                    Create Post
                                </Link>

                                {/* Logout */}

                                <button

                                    onClick={logout}

                                    className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"

                                >

                                    Logout

                                </button>

                            </>

                        ) : (

                            <>

                                {/* Login */}

                                <Link
                                    to="/login"
                                >
                                    Login
                                </Link>

                                {/* Register */}

                                <Link
                                    to="/register"
                                >
                                    Register
                                </Link>

                            </>

                        )

                    }

                </div>

            </div>

        </nav>

    );

}

export default Navbar;