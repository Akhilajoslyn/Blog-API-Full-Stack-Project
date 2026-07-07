import { useEffect, useState }
from "react";

import {
    useNavigate,
    useParams
}
from "react-router-dom";

import API from "../api/axios";

function EditPost() {

    const { id } =
    useParams();

    const navigate =
    useNavigate();

    const [formData, setFormData] =
    useState({

        title: "",

        content: ""

    });

    const fetchPost =
    async () => {

        try {

            const response =
            await API.get(
                `/posts/${id}`
            );

            setFormData({

                title:
                response.data.data.title,

                content:
                response.data.data.content

            });

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchPost();

    }, []);

    const handleChange =
    (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value

        });

    };

    const handleSubmit =
    async (e) => {

        e.preventDefault();

        try {

            await API.put(

                `/posts/${id}`,

                formData

            );

            alert(
                "Post Updated"
            );

            navigate(
                `/posts/${id}`
            );

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="max-w-4xl mx-auto p-6">

            <div className="bg-white p-8 rounded shadow">

                <h1 className="text-3xl font-bold mb-6">

                    Edit Post

                </h1>

                <form

                    onSubmit={handleSubmit}

                    className="space-y-4"

                >

                    <input

                        type="text"

                        name="title"

                        value={formData.title}

                        onChange={handleChange}

                        className="w-full border p-3 rounded"

                    />

                    <textarea

                        rows="8"

                        name="content"

                        value={formData.content}

                        onChange={handleChange}

                        className="w-full border p-3 rounded"

                    />

                    <button

                        className="bg-blue-600 text-white px-5 py-2 rounded"

                    >

                        Update Post

                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditPost;