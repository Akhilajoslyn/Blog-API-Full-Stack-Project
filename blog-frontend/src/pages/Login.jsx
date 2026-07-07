import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";

import { useAuth }
from "../context/AuthContext";

import toast
from "react-hot-toast";

function Login() {


const navigate =
useNavigate();

const { login } =
useAuth();

const [formData, setFormData] =
useState({

    email: "",

    password: ""

});

const [loading, setLoading] =
useState(false);

const [error, setError] =
useState("");

const handleChange = (e) => {

    setFormData({

        ...formData,

        [e.target.name]:
        e.target.value

    });

};

// Handle Login Request

const handleSubmit =
async (e) => {

    e.preventDefault();

    try {

        setLoading(true);

        setError("");

        const response =
        await API.post(

            "/auth/login",

            formData

        );

        const {

            user,

            accessToken

        } =
        response.data.data;

        // Store User And Token

        login(

            user,

            accessToken

        );

        // Show Success Message

        toast.success(
            "Login Successful"
        );

        // Redirect To Home Page

        navigate("/");

    } catch (error) {

        const errorMessage =

            error.response?.data?.message ||

            "Login Failed";

        setError(
            errorMessage
        );

        // Show Error Message

        toast.error(
            errorMessage
        );

    } finally {

        setLoading(false);

    }

};

return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">

            <h2 className="text-3xl font-bold text-center mb-6">

                Login

            </h2>

            {

                error && (

                    <p className="text-red-500 mb-4">

                        {error}

                    </p>

                )

            }

            <form

                onSubmit={handleSubmit}

                className="space-y-4"

            >

                <input

                    type="email"

                    name="email"

                    placeholder="Enter Email"

                    value={formData.email}

                    onChange={handleChange}

                    className="w-full border p-3 rounded"

                />

                <input

                    type="password"

                    name="password"

                    placeholder="Enter Password"

                    value={formData.password}

                    onChange={handleChange}

                    className="w-full border p-3 rounded"

                />

                <button

                    type="submit"

                    disabled={loading}

                    className="w-full bg-green-600 text-white p-3 rounded hover:bg-green-700"

                >

                    {

                        loading

                        ? "Logging In..."

                        : "Login"

                    }

                </button>

            </form>

        </div>

    </div>

);


}

export default Login;
