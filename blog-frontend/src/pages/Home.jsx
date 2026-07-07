import { useEffect, useState } from "react";

import API from "../api/axios";

import PostCard from "../components/PostCard";

function Home() {

    const [posts, setPosts] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);

    const fetchPosts =
        async () => {

            try {

                const response =
                    await API.get(

                        `/posts?page=${page}&search=${search}`

                    );

                console.log(
                    response.data.data
                );

                setPosts(

                    response.data.data.posts

                );

                setTotalPages(

                    response.data.data.totalPages

                );

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        };

    useEffect(() => {

        fetchPosts();

    }, [page]);

    const handleSearch =
        async (e) => {

            e.preventDefault();

            fetchPosts();

        };

    if (loading) {

        return (

            <h2 className="text-center mt-10">

                Loading Posts...

            </h2>

        );

    }

    return (

        <div className="max-w-7xl mx-auto p-6">

            <h1 className="text-4xl font-bold mb-6">

                Latest Blog Posts

            </h1>

            {/* Search */}

            <form

                onSubmit={handleSearch}

                className="flex gap-3 mb-8"

            >

                <input

                    type="text"

                    placeholder="Search Posts"

                    value={search}

                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }

                    className="border p-3 flex-1 rounded"
                />

                <button

                    className="bg-blue-600 text-white px-5 rounded"

                >

                    Search

                </button>

            </form>

            {/* Posts */}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {

                    posts.map(

                        (post) => (

                            <PostCard

                                key={post._id}

                                post={post}

                            />

                        )

                    )

                }

            </div>

            {/* Pagination */}

            <div className="flex justify-center gap-4 mt-10">

                <button

                    disabled={page === 1}

                    onClick={() =>
                        setPage(
                            page - 1
                        )
                    }

                    className="bg-gray-700 text-white px-4 py-2 rounded"

                >

                    Previous

                </button>

                <span className="text-lg font-semibold">

                    Page {page} of {totalPages}

                </span>

                <button

                    disabled={
                        page === totalPages
                    }

                    onClick={() =>
                        setPage(
                            page + 1
                        )
                    }

                    className="bg-gray-700 text-white px-4 py-2 rounded"

                >

                    Next

                </button>

            </div>

        </div>

    );

}

export default Home;