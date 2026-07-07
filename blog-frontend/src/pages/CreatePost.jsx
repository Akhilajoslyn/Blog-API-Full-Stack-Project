import { useState } from "react";

import { useNavigate }
from "react-router-dom";

import API from "../api/axios";

import toast
from "react-hot-toast";

function CreatePost() {

    const navigate =
    useNavigate();

    const [formData, setFormData] =
    useState({

        title: "",

        content: ""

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

    // Handle Create Post Request

    const handleSubmit =
    async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            setError("");

            const response =
            await API.post(

                "/posts",

                formData

            );

            // Show Success Message

            toast.success(
                response.data.message
            );

            // Redirect To Home Page

            navigate("/");

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Failed To Create Post";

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

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl">

                <h2 className="text-3xl font-bold text-center mb-6">

                    Create New Post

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

                        name="title"

                        placeholder="Enter Post Title"

                        value={formData.title}

                        onChange={handleChange}

                        className="w-full border p-3 rounded"

                    />

                    <textarea

                        name="content"

                        placeholder="Write Your Content"

                        rows="8"

                        value={formData.content}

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

                            ? "Creating..."

                            : "Create Post"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default CreatePost;