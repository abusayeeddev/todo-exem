
import { useState } from "react";
import { Search, UserPlus, MoreHorizontal } from "lucide-react";
import Button from "../Common/Button";

const initialUsers = [
  { id: 1, name: "James Wilson", email: "james@example.com", role: "Customer", status: "Active" },
  { id: 2, name: "Sarah Miller", email: "sarah@example.com", role: "Admin", status: "Active" },
  { id: 3, name: "David Brown", email: "david@example.com", role: "Customer", status: "Inactive" },
  { id: 4, name: "Emma Davis", email: "emma@example.com", role: "Editor", status: "Active" },
  { id: 5, name: "Michael Smith", email: "michael@example.com", role: "Customer", status: "Active" },
];

const Users = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const addUser = () => {
    const name = prompt("Enter user name:");
    if (!name?.trim()) return;

    const email = prompt("Enter user email:");
    if (!email?.trim()) return;

    setUsers((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        role: "Customer",
        status: "Active",
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#20231f]">Users</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your registered users.
          </p>
        </div>

        <Button onClick={addUser}>
          <UserPlus size={17} /> Add user
        </Button>
      </div>

      <div className="rounded-xl border border-[#e8ebe6] bg-white">
        <div className="border-b border-[#e8ebe6] p-5">
          <div className="flex max-w-sm items-center gap-2 rounded-lg border border-[#e8ebe6] px-3">
            <Search size={17} className="text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="h-10 w-full text-sm outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-left text-sm">
            <thead className="bg-[#f8f9f7] text-xs text-gray-400">
              <tr>
                <th className="px-5 py-4 font-medium">User</th>
                <th className="px-5 py-4 font-medium">Role</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-t border-[#f0f1ee]">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#20231f]">{user.name}</p>
                    <p className="mt-1 text-xs text-gray-400">{user.email}</p>
                  </td>
                  <td className="px-5 py-4 text-gray-500">{user.role}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${
                      user.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      aria-label={`Actions for ${user.name}`}
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-5 py-10 text-center text-gray-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
