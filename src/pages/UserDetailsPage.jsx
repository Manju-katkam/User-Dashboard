import React from "react";
import { useParams, Link } from "react-router-dom";
import { useUsers } from "../context/UserContext";

const UserDetailsPage = () => {
  const { id } = useParams();
  const { users } = useUsers();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return <p className="text-center text-red-500 mt-10">User not found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center rounded-md">
        <h1 className="text-lg sm:text-2xl font-bold">User Details</h1>
        <Link
          to="/"
          className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-gray-100"
        >
          Back
        </Link>
      </header>

      {/* Details Card */}
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          {user.name}
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Phone:</span> {user.phone}</p>
          <p><span className="font-semibold">Website:</span> {user.website}</p>
          <p><span className="font-semibold">Company:</span> {user.company?.name}</p>
          <p><span className="font-semibold">Address:</span> {user.address?.street}, {user.address?.city}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
