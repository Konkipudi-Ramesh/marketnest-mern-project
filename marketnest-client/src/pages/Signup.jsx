import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await api.post("/auth/signup", {
        name,
        email,
        password,
        role
      });

      alert("Signup successful");

      navigate("/login");

    } catch (error) {

      console.error(error);
      alert("Signup failed");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-80"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          Signup
        </h2>

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-4 rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >

          <option value="customer">Customer</option>
          <option value="brand">Brand</option>

        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Signup
        </button>

      </form>

    </div>
  );
}