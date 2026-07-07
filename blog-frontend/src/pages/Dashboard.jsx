import { useEffect, useState } from "react";

import API from "../api/axios";

import { Link } from "react-router-dom";

function Dashboard() {

    const [posts, setPosts] =
    useState([]);

    const fetchPosts =
    async () => {

        try {

            const response =
            await API.get(

                "/posts/my-posts"

            );

            setPosts(

                response.data.data

            );

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchPosts();

    }, []);

    return (

        <div className="max-w-6xl mx-auto p-6">

            <h1 className="text-4xl font-bold mb-6">

                My Posts

            </h1>

            <div className="grid gap-4">

                {

                    posts.map(

                        (post)=>(

                            <div

                                key={post._id}

                                className="bg-white p-5 rounded shadow"

                            >

                                <h2 className="text-2xl font-bold">

                                    {post.title}

                                </h2>

                                <p className="mt-2">

                                    {post.content.substring(0,100)}...

                                </p>

                                <Link

                                    to={`/posts/${post._id}`}

                                    className="text-blue-600"

                                >

                                    View

                                </Link>

                            </div>

                        )

                    )

                }

            </div>

        </div>

    );

}

export default Dashboard;