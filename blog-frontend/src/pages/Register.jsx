import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";

import toast
from "react-hot-toast";

function Register() {

    const navigate =
    useNavigate();

    const [formData, setFormData] =
    useState({

        name: "",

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

    // Handle Registration Request

    const handleSubmit =
    async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            setError("");

            const response =
            await API.post(

                "/auth/register",

                formData

            );

            // Show Success Message

            toast.success(
                response.data.message
            );

            // Redirect To Login Page

            navigate("/login");

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Registration Failed";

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

                    Register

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

                        type="text"

                        name="name"

                        placeholder="Enter Name"

                        value={formData.name}

                        onChange={handleChange}

                        className="w-full border p-3 rounded"

                    />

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

                        className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"

                    >

                        {

                            loading

                            ? "Registering..."

                            : "Register"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Register;