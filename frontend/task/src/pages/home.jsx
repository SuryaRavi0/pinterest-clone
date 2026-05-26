import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../service/api";

function Home() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    const getPosts = async () => {

      try {

        const res = await api.get("/posts");

        setPosts(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    getPosts();

  }, []);

  return (

    <div className="p-6 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">

      {posts.map((post) => (

        <Link
          to={`/post/${post._id}`}
          key={post._id}
        >

          <div className="mb-4 break-inside-avoid rounded-2xl overflow-hidden shadow-md bg-white hover:scale-105 transition cursor-pointer">

            <img
              src={`http://localhost:5000/uploads/${post.image}`}
              alt=""
              className="w-full"
            />

            <h2 className="p-3 font-semibold">
              {post.title}
            </h2>

          </div>

        </Link>

      ))}

    </div>

  );
}

export default Home;