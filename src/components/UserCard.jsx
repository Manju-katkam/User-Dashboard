const UserCard = ({ user }) => {
  return (
    <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition duration-300">
      <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
      <p className="text-gray-500">{user.phone}</p>
    </div>
  );
};

export default UserCard;
