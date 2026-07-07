import { Link } from "react-router-dom";

function PostCard({ post }) {

    return (

        <div className="bg-white shadow-md rounded-lg p-5">

            <h2 className="text-xl font-bold mb-2">

                {post.title}

            </h2>

            <p className="text-gray-600 mb-3">

                By {post.author?.name}

            </p>

            <p className="text-gray-700 mb-4">

                {post.content.substring(0, 120)}...

            </p>

            <Link

                to={`/posts/${post._id}`}

                className="bg-blue-600 text-white px-4 py-2 rounded"

            >

                Read More

            </Link>

        </div>

    );

}

export default PostCard;