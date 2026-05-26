import { useState } from "react";
import api from "../service/api";

function CreatePost() {

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // IMAGE UPLOAD
      const data = new FormData();

      data.append("image", file);

      const uploadRes = await api.post(
        "/upload",
        data
      );

      // CREATE POST
      const newPost = {
        title,
        image: uploadRes.data,
        userId: "123",
      };

      await api.post("/posts", newPost);

      alert("Post Created");

    } catch (err) {
      console.log(err);
    }

  };

  return (

    <div className="flex justify-center items-center h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold mb-6 text-center text-red-500">
          Create Post
        </h1>

        <input
          type="text"
          placeholder="Title"
          className="border w-full p-3 mb-4 rounded-lg"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          className="mb-4"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          type="submit"
          className="bg-red-500 text-white w-full p-3 rounded-lg"
        >
          Upload
        </button>

      </form>

    </div>

  );
}

export default CreatePost;