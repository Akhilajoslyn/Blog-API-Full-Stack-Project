import { useEffect, useState } from "react";

import {
    useParams,
    Link,
    useNavigate
} from "react-router-dom";

import API from "../api/axios";

import CommentSection
from "../components/CommentSection";

import { useAuth }
from "../context/AuthContext";

import toast
from "react-hot-toast";

function PostDetails() {

    const { id } =
    useParams();

    const navigate =
    useNavigate();

    const { user } =
    useAuth();

    const [post, setPost] =
    useState(null);

    const [loading, setLoading] =
    useState(true);

    // Fetch Single Post

    const fetchPost =
    async () => {

        try {

            const response =
            await API.get(

                `/posts/${id}`

            );

            setPost(
                response.data.data
            );

        } catch (error) {

            toast.error(
                "Failed To Load Post"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchPost();

    }, []);

    // Delete Post

    const deletePost =
    async () => {

        const confirmDelete =
        window.confirm(

            "Are you sure you want to delete this post?"

        );

        if (!confirmDelete)
        return;

        try {

            await API.delete(

                `/posts/${id}`

            );

            // Show Success Message

            toast.success(
                "Post Deleted Successfully"
            );

            // Redirect To Home Page

            navigate("/");

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Failed To Delete Post";

            toast.error(
                errorMessage
            );

        }

    };

    if (loading) {

        return (

            <h2 className="text-center mt-10 text-xl">

                Loading...

            </h2>

        );

    }

    if (!post) {

        return (

            <h2 className="text-center mt-10 text-xl">

                Post Not Found

            </h2>

        );

    }

    return (

        <div className="max-w-4xl mx-auto p-6">

            <div className="bg-white shadow-lg rounded-lg p-8">

                <h1 className="text-4xl font-bold mb-4">

                    {post.title}

                </h1>

                <p className="text-gray-600 mb-4">

                    By {post.author?.name}

                </p>

                {

                    user &&

                    user._id === post.author?._id && (

                        <div className="flex gap-3 mb-6">

                            <Link

                                to={`/edit-post/${post._id}`}

                                className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"

                            >

                                Edit Post

                            </Link>

                            <button

                                onClick={deletePost}

                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"

                            >

                                Delete Post

                            </button>

                        </div>

                    )

                }

                <p className="text-lg leading-8">

                    {post.content}

                </p>

            </div>

            <CommentSection

                postId={id}

            />

        </div>

    );

}

export default PostDetails;