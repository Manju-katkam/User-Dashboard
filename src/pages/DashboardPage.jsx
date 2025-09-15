import React from "react";
import { useUsers } from "../context/UserContext";
import UserCard from "../components/UserCard";

const DashboardPage = () => {
  const { users, loading } = useUsers();

  if (loading) {
    return <p className="text-center text-gray-600 mt-10">Loading users...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-lg sm:text-2xl font-bold"></h1>
        <button className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-gray-100">
          Logout
        </button>
      </header>

      {/* Users Grid */}
      <main className="p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Users</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
