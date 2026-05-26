import { useState } from "react";
import api from "../service/api";

function Register() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    try {

      const res = await api.post("/auth/register", {
        username,
        email,
        password,
      });

      console.log(res.data);

      alert("User Registered Successfully");

    } catch (err) {
      console.log(err);
      alert("Registration Failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">

        <h1 className="text-3xl font-bold mb-6 text-center text-red-500">
          Register
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="border w-full p-3 mb-4 rounded-lg"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-3 mb-4 rounded-lg"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-3 mb-4 rounded-lg"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="bg-red-500 text-white w-full p-3 rounded-lg"
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;