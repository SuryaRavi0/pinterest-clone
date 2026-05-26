import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../service/api";

function PostDetail() {

  const { id } = useParams();

  const [post, setPost] = useState(null);

  const [comment, setComment] = useState("");

  useEffect(() => {

    const getPost = async () => {

      try {

        const res = await api.get(`/posts/${id}`);

        setPost(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    getPost();

  }, [id]);


  const handleLike = async () => {

    try {

      await api.put(`/posts/${id}/like`, {
        userId: "123",
      });

      const res = await api.get(`/posts/${id}`);

      setPost(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  const addComment = async () => {

    if (!comment) return;

    try {

      await api.put(`/posts/${id}/comment`, {
        comment,
      });

      const res = await api.get(`/posts/${id}`);

      setPost(res.data);

      setComment("");

    } catch (err) {

      console.log(err);

    }

  };


  if (!post) {

    return (
      <h1 className="text-center mt-20 text-3xl">
        Loading...
      </h1>
    );

  }


  return (

    <div className="flex justify-center p-10 bg-gray-100 min-h-screen">

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl max-w-5xl w-full grid md:grid-cols-2">

        <img
          src={`http://localhost:5000/uploads/${post.image}`}
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="p-8 flex flex-col">

          <h1 className="text-4xl font-bold mb-5">
            {post.title}
          </h1>

          <button
            onClick={handleLike}
            className="bg-red-500 text-white px-6 py-3 rounded-full w-fit"
          >
            ❤️ {post.likes?.length || 0}
          </button>

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">
              Comments
            </h2>

            <div className="flex gap-3 mb-5">

              <input
                type="text"
                placeholder="Write a comment..."
                className="border p-3 rounded-lg flex-1 outline-none"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button
                onClick={addComment}
                className="bg-black text-white px-5 rounded-lg"
              >
                Post
              </button>

            </div>

            <div className="space-y-3">

              {post.comments?.map((cmt, index) => (

                <div
                  key={index}
                  className="bg-gray-100 p-3 rounded-lg"
                >
                  {cmt}
                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default PostDetail;