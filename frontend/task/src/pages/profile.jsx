import { useEffect, useState } from "react";
import api from "../service/api";

function Profile() {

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

    <div className="p-10">

      <div className="text-center mb-10">

        <img
          src="https://i.pravatar.cc/150"
          alt=""
          className="w-32 h-32 rounded-full mx-auto mb-4"
        />

        <h1 className="text-4xl font-bold">
          My Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Uploaded Pins
        </p>

      </div>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">

        {posts.map((post) => (

          <div
            key={post._id}
            className="mb-4 break-inside-avoid rounded-2xl overflow-hidden shadow-md bg-white"
          >

            <img
              src={`http://localhost:5000/uploads/${post.image}`}
              alt=""
              className="w-full"
            />

            <h2 className="p-3 font-semibold">
              {post.title}
            </h2>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Profile;