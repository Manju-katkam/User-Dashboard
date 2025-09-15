export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg sm:text-2xl font-bold">User Dashboard</h1>
      <button className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-gray-100">
        Logout
      </button>
    </header>
  );
}
