import React, { useEffect, useState } from "react";

export default function Try() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5;

  const fetchUsers = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (res) {
        setUsers(await res.json());
      } else {
        console.error("Failed to fetch users");
      }
    } catch (e) {
      console.error(e.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const searchTerm = search.toLowerCase() || "";

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm) ||
      user.username.toLowerCase().includes(searchTerm),
  );

  const lastIndex = currentPage * limit;
  const startIndex = lastIndex - limit;

  const currentUsers = filteredUsers.slice(startIndex, lastIndex);

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <h1>User Table</h1>

      <input
        type="text"
        name="search"
        id="search"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-2 py-1"
      />

      <table className="m-4 border border-gray-600 border-collapse">
        <thead className="bg-gray-300">
          <tr>
            <th className="border border-gray-600 p-2">ID</th>
            <th className="border border-gray-600 p-2">Name</th>
            <th className="border border-gray-600 p-2">Username</th>
            <th className="border border-gray-600 p-2">Email</th>
            <th className="border border-gray-600 p-2">Phone No</th>
            <th className="border border-gray-600 p-2">City</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user) => {
            return (
              <tr key={user.id}>
                <td className="border border-gray-600 p-2">{user.id}</td>
                <td className="border border-gray-600 p-2">{user.name}</td>
                <td className="border border-gray-600 p-2">{user.username}</td>
                <td className="border border-gray-600 p-2">{user.email}</td>
                <td className="border border-gray-600 p-2">{user.phone}</td>
                <td className="border border-gray-600 p-2">
                  {user.address.city}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="w-3xl flex justify-between">
        <button
          className="px-2 border font-semibold text-lg cursor-pointer"
          onClick={() => {
            setCurrentPage(currentPage - 1);
          }}
          disabled={currentPage == 1}
        >
          Prev
        </button>
        <button
          className="px-2 border font-semibold text-lg cursor-pointer"
          onClick={() => {
            setCurrentPage(currentPage + 1);
          }}
          disabled={lastIndex >= filteredUsers.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}
