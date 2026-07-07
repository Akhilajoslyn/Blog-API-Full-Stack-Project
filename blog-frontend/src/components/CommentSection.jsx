import { useEffect, useState } from "react";

import API from "../api/axios";

import { useAuth } from "../context/AuthContext";

import toast
from "react-hot-toast";

function CommentSection({ postId }) {

    const { token, user } =
    useAuth();

    const [comments, setComments] =
    useState([]);

    const [editingId, setEditingId] =
    useState(null);

    const [editText, setEditText] =
    useState("");

    const [text, setText] =
    useState("");

    // Fetch All Comments

    const fetchComments =
    async () => {

        try {

            const response =
            await API.get(

                `/comments/${postId}`

            );

            setComments(

                response.data.data

            );

        } catch (error) {

            toast.error(
                "Failed To Load Comments"
            );

        }

    };

    useEffect(() => {

        fetchComments();

    }, []);

    // Add New Comment

    const addComment =
    async (e) => {

        e.preventDefault();

        try {

            await API.post(

                `/comments/${postId}`,

                {
                    text
                }

            );

            setText("");

            toast.success(
                "Comment Added Successfully"
            );

            fetchComments();

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Failed To Add Comment";

            toast.error(
                errorMessage
            );

        }

    };

    // Delete Comment

    const deleteComment =
    async (commentId) => {

        try {

            await API.delete(

                `/comments/${commentId}`

            );

            toast.success(
                "Comment Deleted Successfully"
            );

            fetchComments();

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Failed To Delete Comment";

            toast.error(
                errorMessage
            );

        }

    };

    // Update Comment

    const updateComment =
    async (commentId) => {

        try {

            await API.put(

                `/comments/${commentId}`,

                {
                    text: editText
                }

            );

            setEditingId(null);

            setEditText("");

            toast.success(
                "Comment Updated Successfully"
            );

            fetchComments();

        } catch (error) {

            const errorMessage =

                error.response?.data?.message ||

                "Failed To Update Comment";

            toast.error(
                errorMessage
            );

        }

    };

    return (

        <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">

                Comments

            </h2>

            {

                token && (

                    <form
                        onSubmit={addComment}
                        className="mb-6"
                    >

                        <textarea

                            value={text}

                            onChange={(e) =>
                                setText(
                                    e.target.value
                                )
                            }

                            placeholder="Write a comment..."

                            className="w-full border p-3 rounded"

                        />

                        <button

                            className="bg-blue-600 text-white px-4 py-2 rounded mt-3"

                        >

                            Add Comment

                        </button>

                    </form>

                )

            }

            <div className="space-y-4">

                {

                    comments.map((comment) => (

                        <div

                            key={comment._id}

                            className="bg-gray-100 p-4 rounded"

                        >

                            <h3 className="font-bold">

                                {comment.user?.name}

                            </h3>

                            {

                                editingId === comment._id

                                ? (

                                    <>

                                        <textarea

                                            value={editText}

                                            onChange={(e) =>

                                                setEditText(

                                                    e.target.value

                                                )

                                            }

                                            className="w-full border p-2 rounded mt-2"

                                        />

                                        <button

                                            onClick={() =>

                                                updateComment(

                                                    comment._id

                                                )

                                            }

                                            className="bg-green-600 text-white px-3 py-1 rounded mt-2"

                                        >

                                            Save

                                        </button>

                                    </>

                                )

                                : (

                                    <p>

                                        {comment.text}

                                    </p>

                                )

                            }

                            {

                                user &&

                                user._id === comment.user?._id && (

                                    <div className="flex gap-2 mt-3">

                                        <button

                                            onClick={() => {

                                                setEditingId(

                                                    comment._id

                                                );

                                                setEditText(

                                                    comment.text

                                                );

                                            }}

                                            className="bg-yellow-500 text-white px-3 py-1 rounded"

                                        >

                                            Edit

                                        </button>

                                        <button

                                            onClick={() =>

                                                deleteComment(

                                                    comment._id

                                                )

                                            }

                                            className="bg-red-500 text-white px-3 py-1 rounded"

                                        >

                                            Delete

                                        </button>

                                    </div>

                                )

                            }

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default CommentSection;