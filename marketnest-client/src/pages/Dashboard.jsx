import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    archived: 0
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await api.get("/products/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setStats(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-10">
        Brand Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-lg font-semibold">Total Products</h2>
          <p className="text-3xl font-bold mt-2">{stats.total}</p>
        </div>

        <div className="bg-green-100 p-6 rounded shadow text-center">
          <h2 className="text-lg font-semibold">Published</h2>
          <p className="text-3xl font-bold mt-2">{stats.published}</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded shadow text-center">
          <h2 className="text-lg font-semibold">Draft</h2>
          <p className="text-3xl font-bold mt-2">{stats.draft}</p>
        </div>

        <div className="bg-red-100 p-6 rounded shadow text-center">
          <h2 className="text-lg font-semibold">Archived</h2>
          <p className="text-3xl font-bold mt-2">{stats.archived}</p>
        </div>

      </div>

    </div>
  );
}