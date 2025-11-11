"use client";
import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api";

type User = {
  id: string;
  username: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers(); // ✅ returns the array directly
      setUsers(Array.isArray(data) ? data : []);
      console.log("Users:", data);
    } catch {
      setError("Unauthorized — Please login");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Users</h2>
        <button
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <ul className="space-y-3">
        {users.map((user) => (
          <li key={user.id} className="bg-gray-800 p-4 rounded-lg shadow">
            {user.username}
          </li>
        ))}
      </ul>
    </div>
  );
}
